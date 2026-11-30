using FirebaseAdmin;
using FirebaseAdmin.Auth;
using Google.Apis.Auth.OAuth2;
using Google.Cloud.Firestore;
using MBJC.API.Data;
using MBJC.API.Models;

namespace MBJC.API.Services;

public class FirebaseSettings
{
    public bool Enabled { get; set; } = false;
    public string ProjectId { get; set; } = string.Empty;
    public string CredentialPath { get; set; } = "serviceAccountKey.json";
}

public class FirebaseService
{
    private readonly ILogger<FirebaseService> _logger;
    private readonly IConfiguration _configuration;
    private readonly FirebaseSettings _settings;
    private FirebaseApp? _firebaseApp;
    private FirestoreDb? _firestoreDb;
    private bool _isInitialized = false;

    public FirebaseService(ILogger<FirebaseService> logger, IConfiguration configuration)
    {
        _logger = logger;
        _configuration = configuration;
        _settings = _configuration.GetSection("Firebase").Get<FirebaseSettings>() ?? new FirebaseSettings();

        InitializeFirebase();
    }

    public bool IsInitialized => _isInitialized;
    public string ProjectId => _settings.ProjectId;
    public FirestoreDb? Firestore => _firestoreDb;

    private void InitializeFirebase()
    {
        if (!_settings.Enabled)
        {
            _logger.LogInformation("Firebase is currently disabled in configuration (Firebase:Enabled = false). Running in local mode.");
            return;
        }

        try
        {
            var credentialPath = ResolveCredentialPath(_settings.CredentialPath);

            if (!File.Exists(credentialPath))
            {
                _logger.LogWarning("Firebase credential file was not found at '{Path}'. Running with local data store until credential file is provided.", credentialPath);
                return;
            }

            // Initialize FirebaseApp if not already initialized
            if (FirebaseApp.DefaultInstance == null)
            {
#pragma warning disable CS0618
                var credential = GoogleCredential.FromFile(credentialPath);
#pragma warning restore CS0618
                _firebaseApp = FirebaseApp.Create(new AppOptions
                {
                    Credential = credential,
                    ProjectId = string.IsNullOrWhiteSpace(_settings.ProjectId) ? null : _settings.ProjectId
                });
            }
            else
            {
                _firebaseApp = FirebaseApp.DefaultInstance;
            }

            // Resolve ProjectId from settings or credential file
            var effectiveProjectId = _settings.ProjectId;
            if (string.IsNullOrWhiteSpace(effectiveProjectId))
            {
                effectiveProjectId = _firebaseApp.Options.ProjectId ?? "mbjc-junior-college";
            }

            // Initialize Firestore
            Environment.SetEnvironmentVariable("GOOGLE_APPLICATION_CREDENTIALS", credentialPath);
            _firestoreDb = FirestoreDb.Create(effectiveProjectId);
            _isInitialized = true;

            _logger.LogInformation("Firebase Admin SDK and Firestore successfully initialized for project '{ProjectId}'.", effectiveProjectId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to initialize Firebase Admin SDK or Firestore.");
            _isInitialized = false;
        }
    }

    private string ResolveCredentialPath(string configPath)
    {
        if (Path.IsPathRooted(configPath) && File.Exists(configPath))
            return configPath;

        var searchDirs = new[]
        {
            Directory.GetCurrentDirectory(),
            AppContext.BaseDirectory,
            Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "../../../")),
            Path.Combine(Directory.GetCurrentDirectory(), "backend/MBJC.API"),
            Path.Combine(Directory.GetCurrentDirectory(), "MBJC.API")
        };

        foreach (var dir in searchDirs)
        {
            if (!Directory.Exists(dir)) continue;

            // 1. Direct configured filename
            var direct = Path.Combine(dir, configPath);
            if (File.Exists(direct)) return direct;

            // 2. Any downloaded service account key with *firebase-adminsdk*.json
            var matching = Directory.GetFiles(dir, "*firebase-adminsdk*.json").FirstOrDefault();
            if (matching != null) return matching;

            // 3. Common alternative: serviceAccountKey.json
            var alt = Path.Combine(dir, "serviceAccountKey.json");
            if (File.Exists(alt)) return alt;
        }

        return Path.Combine(Directory.GetCurrentDirectory(), configPath);
    }

    /// <summary>
    /// Verifies a Firebase ID token sent from the client.
    /// </summary>
    public async Task<FirebaseToken?> VerifyTokenAsync(string idToken, CancellationToken ct = default)
    {
        if (!_isInitialized || _firebaseApp == null) return null;
        try
        {
            var auth = FirebaseAuth.GetAuth(_firebaseApp);
            return await auth.VerifyIdTokenAsync(idToken, ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning("Token verification failed: {Message}", ex.Message);
            return null;
        }
    }

    /// <summary>
    /// Creates or updates a user in Firebase Authentication mapped to a 6-digit college ID.
    /// Email format: {sixDigitId}@mbjc.edu.in
    /// </summary>
    public async Task<UserRecord?> SyncUserToFirebaseAuthAsync(string sixDigitId, string password, string displayName, string role, bool mustChangePassword)
    {
        if (!_isInitialized || _firebaseApp == null) return null;

        var auth = FirebaseAuth.GetAuth(_firebaseApp);
        var email = $"{sixDigitId}@mbjc.edu.in";
        var uid = $"mbjc_{role.ToLower()}_{sixDigitId}";

        try
        {
            UserRecord userRecord;
            try
            {
                userRecord = await auth.GetUserAsync(uid);
                // Update existing user
                var updateArgs = new UserRecordArgs
                {
                    Uid = uid,
                    Email = email,
                    DisplayName = displayName,
                    Password = password
                };
                userRecord = await auth.UpdateUserAsync(updateArgs);
            }
            catch (FirebaseAuthException ex) when (ex.AuthErrorCode == AuthErrorCode.UserNotFound)
            {
                // Create user
                var createArgs = new UserRecordArgs
                {
                    Uid = uid,
                    Email = email,
                    EmailVerified = true,
                    DisplayName = displayName,
                    Password = password,
                    Disabled = false
                };
                userRecord = await auth.CreateUserAsync(createArgs);
            }

            // Set custom claims (role, sixDigitId, mustChangePassword)
            var claims = new Dictionary<string, object>
            {
                { "role", role },
                { "sixDigitId", sixDigitId },
                { "mustChangePassword", mustChangePassword }
            };
            await auth.SetCustomUserClaimsAsync(uid, claims);

            _logger.LogInformation("Firebase Auth synchronized for {Role} {SixDigitId} ({Email})", role, sixDigitId, email);
            return userRecord;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error syncing Firebase Auth user {SixDigitId}", sixDigitId);
            throw;
        }
    }

    private static object? ToFirestoreValue(object? obj)
    {
        if (obj == null) return null;
        if (obj is string || obj is bool || obj is int || obj is long || obj is double || obj is float)
            return obj;
        if (obj is decimal d)
            return (double)d;
        if (obj is DateTime dt)
            return dt.ToUniversalTime().ToString("o");

        if (obj is System.Collections.IEnumerable list && obj is not string)
        {
            var resultList = new List<object?>();
            foreach (var item in list) resultList.Add(ToFirestoreValue(item));
            return resultList;
        }

        var dict = new Dictionary<string, object?>();
        var type = obj.GetType();
        foreach (var prop in type.GetProperties())
        {
            if (prop.CanRead)
            {
                var name = char.ToLowerInvariant(prop.Name[0]) + prop.Name.Substring(1);
                dict[name] = ToFirestoreValue(prop.GetValue(obj));
            }
        }
        return dict;
    }

    private static Dictionary<string, object?> ToFirestoreDoc(object obj)
    {
        return (Dictionary<string, object?>)ToFirestoreValue(obj)!;
    }

    /// <summary>
    /// Populates all 13 Firestore collections from seed/local data.
    /// </summary>
    public async Task<Dictionary<string, int>> SeedAllCollectionsToFirestoreAsync()
    {
        if (!_isInitialized || _firestoreDb == null)
        {
            throw new InvalidOperationException("Firebase/Firestore is not initialized. Ensure Firebase:Enabled is true and valid credentials are supplied.");
        }

        var results = new Dictionary<string, int>();

        // 1. users
        var users = SeedData.GetUsers();
        var userBatch = _firestoreDb.StartBatch();
        foreach (var u in users)
        {
            var docRef = _firestoreDb.Collection("users").Document(u.SixDigitId);
            userBatch.Set(docRef, ToFirestoreDoc(new
            {
                id = u.Id,
                sixDigitId = u.SixDigitId,
                name = u.Name,
                email = u.Email,
                role = u.Role,
                mustChangePassword = u.MustChangePassword,
                isActive = u.IsActive,
                createdAt = u.CreatedAt.ToString("o")
            }));
        }
        await userBatch.CommitAsync();
        results["users"] = users.Count;

        // 2. students
        var students = SeedData.GetStudents();
        var studentBatch = _firestoreDb.StartBatch();
        foreach (var s in students)
        {
            var docRef = _firestoreDb.Collection("students").Document(s.SixDigitId);
            studentBatch.Set(docRef, ToFirestoreDoc(s));
        }
        await studentBatch.CommitAsync();
        results["students"] = students.Count;

        // 3. teachers
        var teachers = SeedData.GetTeachers();
        var teacherBatch = _firestoreDb.StartBatch();
        foreach (var t in teachers)
        {
            var docRef = _firestoreDb.Collection("teachers").Document(t.SixDigitId);
            teacherBatch.Set(docRef, ToFirestoreDoc(t));
        }
        await teacherBatch.CommitAsync();
        results["teachers"] = teachers.Count;

        // 4. classes (Class XI and Class XII)
        var classBatch = _firestoreDb.StartBatch();
        var classList = new[]
        {
            new { id = "class-11", name = "Class XI", streams = new[] { "Science", "Commerce", "Arts" }, academicYear = "2026-2027" },
            new { id = "class-12", name = "Class XII", streams = new[] { "Science", "Commerce", "Arts" }, academicYear = "2026-2027" }
        };
        foreach (var c in classList)
        {
            var docRef = _firestoreDb.Collection("classes").Document(c.id);
            classBatch.Set(docRef, ToFirestoreDoc(c));
        }
        await classBatch.CommitAsync();
        results["classes"] = classList.Length;

        // 5. subjects
        var subjects = SeedData.GetSubjects();
        var subjectBatch = _firestoreDb.StartBatch();
        foreach (var sub in subjects)
        {
            var docRef = _firestoreDb.Collection("subjects").Document(sub.Code);
            subjectBatch.Set(docRef, ToFirestoreDoc(sub));
        }
        await subjectBatch.CommitAsync();
        results["subjects"] = subjects.Count;

        // 6. attendance
        var attendanceRecords = SeedData.GetAttendanceRecords();
        var attBatch = _firestoreDb.StartBatch();
        foreach (var att in attendanceRecords)
        {
            var docRef = _firestoreDb.Collection("attendance").Document(att.Id);
            attBatch.Set(docRef, ToFirestoreDoc(att));
        }
        await attBatch.CommitAsync();
        results["attendance"] = attendanceRecords.Count;

        // 7. examinations
        var exams = SeedData.GetExaminations();
        var examBatch = _firestoreDb.StartBatch();
        foreach (var ex in exams)
        {
            var docRef = _firestoreDb.Collection("examinations").Document(ex.Id);
            examBatch.Set(docRef, ToFirestoreDoc(ex));
        }
        await examBatch.CommitAsync();
        results["examinations"] = exams.Count;

        // 8. results
        var resList = SeedData.GetResults();
        var resBatch = _firestoreDb.StartBatch();
        foreach (var res in resList)
        {
            var docRef = _firestoreDb.Collection("results").Document(res.Id);
            resBatch.Set(docRef, ToFirestoreDoc(res));
        }
        await resBatch.CommitAsync();
        results["results"] = resList.Count;

        // 9. fees
        var feeRecords = SeedData.GetFeeRecords();
        var feeBatch = _firestoreDb.StartBatch();
        foreach (var f in feeRecords)
        {
            var docRef = _firestoreDb.Collection("fees").Document(f.StudentId);
            feeBatch.Set(docRef, ToFirestoreDoc(new
            {
                studentId = f.StudentId,
                studentName = f.StudentName,
                className = f.ClassName,
                stream = f.Stream,
                totalFees = f.TotalFees,
                concessionAmount = f.ConcessionAmount,
                paidAmount = f.PaidAmount,
                remainingFees = f.RemainingFees,
                status = f.Status,
                transactions = f.Transactions
            }));
        }
        await feeBatch.CommitAsync();
        results["fees"] = feeRecords.Count;

        // 10. feeTransactions
        var allTx = feeRecords.SelectMany(f => f.Transactions).ToList();
        var txBatch = _firestoreDb.StartBatch();
        foreach (var tx in allTx)
        {
            var docRef = _firestoreDb.Collection("feeTransactions").Document(tx.TransactionId);
            txBatch.Set(docRef, ToFirestoreDoc(tx));
        }
        await txBatch.CommitAsync();
        results["feeTransactions"] = allTx.Count;

        // 11. timetables
        var ttList = SeedData.GetTimetableEntries();
        var ttBatch = _firestoreDb.StartBatch();
        foreach (var tt in ttList)
        {
            var docRef = _firestoreDb.Collection("timetables").Document(tt.Id);
            ttBatch.Set(docRef, ToFirestoreDoc(tt));
        }
        await ttBatch.CommitAsync();
        results["timetables"] = ttList.Count;

        // 12. notices
        var notices = SeedData.GetNotices();
        var noticeBatch = _firestoreDb.StartBatch();
        foreach (var n in notices)
        {
            var docRef = _firestoreDb.Collection("notices").Document(n.Id);
            noticeBatch.Set(docRef, ToFirestoreDoc(n));
        }
        await noticeBatch.CommitAsync();
        results["notices"] = notices.Count;

        // 13. settings
        var settingsDoc = _firestoreDb.Collection("settings").Document("college_info");
        await settingsDoc.SetAsync(ToFirestoreDoc(new
        {
            collegeName = "Mahatma Basweshwar Junior College",
            shortName = "MBJC",
            location = "Devnandra, Taluka Pathri, District Parbhani, Maharashtra, India",
            board = "Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE)",
            academicYear = "2026-2027",
            classes = new[] { "Class XI", "Class XII" },
            streams = new[] { "Science", "Commerce", "Arts" },
            palette = new
            {
                primaryTerracotta = "#A94730",
                deepBrickRed = "#853A2B",
                warmPeach = "#DCA58B",
                lightPeach = "#F0D6C5",
                creamBackground = "#F7EFE6",
                warmWhiteCards = "#FFFFFF",
                darkBrownHeadings = "#633B2E",
                mainText = "#39302C",
                mutedText = "#88776C",
                oliveGreen = "#78815B"
            },
            updatedAt = DateTime.UtcNow.ToString("o")
        }));
        results["settings"] = 1;

        return results;
    }
}

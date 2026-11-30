using Microsoft.AspNetCore.Mvc;
using MBJC.API.Data;
using MBJC.API.Services;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FirebaseController : ControllerBase
{
    private readonly FirebaseService _firebaseService;
    private readonly ILogger<FirebaseController> _logger;

    public FirebaseController(FirebaseService firebaseService, ILogger<FirebaseController> logger)
    {
        _firebaseService = firebaseService;
        _logger = logger;
    }

    /// <summary>
    /// Checks the connection status of Firebase Admin SDK & Cloud Firestore.
    /// </summary>
    [HttpGet("status")]
    public IActionResult GetStatus()
    {
        return Ok(new
        {
            isConfiguredAndConnected = _firebaseService.IsInitialized,
            projectId = _firebaseService.ProjectId,
            firestoreAvailable = _firebaseService.Firestore != null,
            collections = new[]
            {
                "users", "students", "teachers", "classes", "subjects",
                "attendance", "examinations", "results", "fees",
                "feeTransactions", "timetables", "notices", "settings"
            },
            instructions = _firebaseService.IsInitialized
                ? "Firebase is connected! You can call POST /api/firebase/seed-all to populate all 13 Firestore collections."
                : "Firebase is currently running in local fallback mode. To connect, place serviceAccountKey.json in the backend project root and set 'Firebase:Enabled': true in appsettings.json."
        });
    }

    /// <summary>
    /// Seeds all 13 Firestore collections with official Maharashtra State Board junior college records.
    /// </summary>
    [HttpPost("seed-all")]
    public async Task<IActionResult> SeedAllCollections()
    {
        if (!_firebaseService.IsInitialized)
        {
            return BadRequest(new
            {
                success = false,
                message = "Firebase is not connected. Please place your serviceAccountKey.json in the backend/MBJC.API directory and set 'Firebase:Enabled': true in appsettings.json."
            });
        }

        try
        {
            var summary = await _firebaseService.SeedAllCollectionsToFirestoreAsync();
            return Ok(new
            {
                success = true,
                message = "All 13 Firestore collections successfully seeded with MBJC college data!",
                migratedCollections = summary
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to seed Firestore collections.");
            return StatusCode(500, new
            {
                success = false,
                message = "Failed to seed Firestore collections: " + ex.Message
            });
        }
    }

    /// <summary>
    /// Provisions Firebase Authentication accounts for the demo 6-digit users.
    /// Maps 6-digit IDs (e.g. 999999, 225001, 125001) to Firebase Auth emails and sets custom claims.
    /// </summary>
    [HttpPost("sync-auth-users")]
    public async Task<IActionResult> SyncAuthUsers()
    {
        if (!_firebaseService.IsInitialized)
        {
            return BadRequest(new
            {
                success = false,
                message = "Firebase is not connected. Enable Firebase in appsettings.json first."
            });
        }

        try
        {
            var users = SeedData.GetUsers();
            var syncedList = new List<object>();

            foreach (var user in users)
            {
                // In production / seed, default passwords are standard demo passwords
                var defaultPassword = user.PasswordHash.Length > 0 ? user.PasswordHash : "Mbjc@2026";
                var record = await _firebaseService.SyncUserToFirebaseAuthAsync(
                    user.SixDigitId,
                    defaultPassword,
                    user.Name,
                    user.Role,
                    user.MustChangePassword
                );

                syncedList.Add(new
                {
                    sixDigitId = user.SixDigitId,
                    email = $"{user.SixDigitId}@mbjc.edu.in",
                    role = user.Role,
                    uid = record?.Uid
                });
            }

            return Ok(new
            {
                success = true,
                message = $"Successfully synced {syncedList.Count} user accounts into Firebase Authentication!",
                users = syncedList
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to sync Firebase Auth users.");
            return StatusCode(500, new
            {
                success = false,
                message = "Failed to sync Firebase Auth users: " + ex.Message
            });
        }
    }
}

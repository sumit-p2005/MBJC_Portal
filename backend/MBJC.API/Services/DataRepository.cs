using System.Text.Json;
using MBJC.API.Data;
using MBJC.API.DTOs;
using MBJC.API.Models;

namespace MBJC.API.Services;

public class DataRepository : IDataRepository
{
    private readonly object _lock = new();
    private readonly string _storagePath = Path.Combine(AppContext.BaseDirectory, "mbjc_data_store.json");

    private List<User> _users = new();
    private List<Student> _students = new();
    private List<Teacher> _teachers = new();
    private List<Subject> _subjects = new();
    private List<AttendanceRecord> _attendance = new();
    private List<Examination> _examinations = new();
    private List<ResultRecord> _results = new();
    private List<FeeRecord> _fees = new();
    private List<TimetableEntry> _timetables = new();
    private List<Notice> _notices = new();

    public DataRepository()
    {
        LoadOrSeed();
    }

    private void LoadOrSeed()
    {
        lock (_lock)
        {
            if (File.Exists(_storagePath))
            {
                try
                {
                    var json = File.ReadAllText(_storagePath);
                    var payload = JsonSerializer.Deserialize<StoragePayload>(json);
                    if (payload != null && payload.Users?.Any() == true)
                    {
                        _users = payload.Users;
                        _students = payload.Students;
                        _teachers = payload.Teachers;
                        _subjects = payload.Subjects;
                        _attendance = payload.Attendance;
                        _examinations = payload.Examinations;
                        _results = payload.Results;
                        _fees = payload.Fees;
                        _timetables = payload.Timetables;
                        _notices = payload.Notices;
                        return;
                    }
                }
                catch
                {
                    // Fall back to seed data if file is corrupt
                }
            }

            _users = SeedData.GetUsers();
            _students = SeedData.GetStudents();
            _teachers = SeedData.GetTeachers();
            _subjects = SeedData.GetSubjects();
            _attendance = SeedData.GetAttendanceRecords();
            _examinations = SeedData.GetExaminations();
            _results = SeedData.GetResults();
            _fees = SeedData.GetFeeRecords();
            _timetables = SeedData.GetTimetableEntries();
            _notices = SeedData.GetNotices();

            Persist();
        }
    }

    private void Persist()
    {
        try
        {
            var payload = new StoragePayload
            {
                Users = _users,
                Students = _students,
                Teachers = _teachers,
                Subjects = _subjects,
                Attendance = _attendance,
                Examinations = _examinations,
                Results = _results,
                Fees = _fees,
                Timetables = _timetables,
                Notices = _notices
            };
            var json = JsonSerializer.Serialize(payload, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_storagePath, json);
        }
        catch
        {
            // Ignore storage write issues in restricted runtimes
        }
    }

    private class StoragePayload
    {
        public List<User> Users { get; set; } = new();
        public List<Student> Students { get; set; } = new();
        public List<Teacher> Teachers { get; set; } = new();
        public List<Subject> Subjects { get; set; } = new();
        public List<AttendanceRecord> Attendance { get; set; } = new();
        public List<Examination> Examinations { get; set; } = new();
        public List<ResultRecord> Results { get; set; } = new();
        public List<FeeRecord> Fees { get; set; } = new();
        public List<TimetableEntry> Timetables { get; set; } = new();
        public List<Notice> Notices { get; set; } = new();
    }

    // --- Auth & Users ---
    public User? GetUserBySixDigitId(string sixDigitId)
    {
        lock (_lock)
        {
            return _users.FirstOrDefault(u => u.SixDigitId == sixDigitId);
        }
    }

    public bool ValidateUserPassword(string sixDigitId, string password)
    {
        lock (_lock)
        {
            var user = _users.FirstOrDefault(u => u.SixDigitId == sixDigitId && u.IsActive);
            if (user == null) return false;
            return user.PasswordHash == password;
        }
    }

    public bool ChangePassword(string sixDigitId, string newPassword)
    {
        lock (_lock)
        {
            var user = _users.FirstOrDefault(u => u.SixDigitId == sixDigitId);
            if (user == null) return false;
            user.PasswordHash = newPassword;
            user.MustChangePassword = false;
            Persist();
            return true;
        }
    }

    public bool ResetPassword(string sixDigitId, string newPassword)
    {
        lock (_lock)
        {
            var user = _users.FirstOrDefault(u => u.SixDigitId == sixDigitId);
            if (user == null) return false;
            user.PasswordHash = newPassword;
            user.MustChangePassword = true; // Force user to update upon next login
            Persist();
            return true;
        }
    }

    public User CreateUser(User user)
    {
        lock (_lock)
        {
            _users.Add(user);
            Persist();
            return user;
        }
    }

    public List<User> GetAllUsers()
    {
        lock (_lock)
        {
            return _users.ToList();
        }
    }

    // --- Students ---
    public List<Student> GetAllStudents(string? className = null, string? stream = null, string? query = null)
    {
        lock (_lock)
        {
            var list = _students.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(className))
                list = list.Where(s => s.ClassName.Equals(className, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(stream))
                list = list.Where(s => s.Stream.Equals(stream, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(query))
            {
                var q = query.ToLower();
                list = list.Where(s => s.FullName.ToLower().Contains(q) || s.SixDigitId.Contains(q) || s.RollNumber.Contains(q));
            }
            return list.OrderBy(s => s.RollNumber).ToList();
        }
    }

    public Student? GetStudentById(string sixDigitId)
    {
        lock (_lock)
        {
            return _students.FirstOrDefault(s => s.SixDigitId == sixDigitId);
        }
    }

    public Student CreateStudent(CreateStudentRequest req)
    {
        lock (_lock)
        {
            if (_students.Any(s => s.SixDigitId == req.SixDigitId) || _users.Any(u => u.SixDigitId == req.SixDigitId))
            {
                throw new InvalidOperationException($"Six-digit ID {req.SixDigitId} already exists.");
            }

            var student = new Student
            {
                SixDigitId = req.SixDigitId,
                FullName = req.FullName,
                FatherName = req.FatherName,
                MotherName = req.MotherName,
                DateOfBirth = req.DateOfBirth,
                Gender = req.Gender,
                Mobile = req.Mobile,
                Address = req.Address,
                ClassName = req.ClassName,
                Stream = req.Stream,
                Division = req.Division,
                RollNumber = req.RollNumber,
                AcademicYear = req.AcademicYear,
                IsActive = true,
                AdmissionDate = DateTime.UtcNow.ToString("yyyy-MM-dd")
            };

            var user = new User
            {
                Id = Guid.NewGuid().ToString(),
                SixDigitId = req.SixDigitId,
                Name = req.FullName,
                Email = $"{req.SixDigitId}@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = string.IsNullOrWhiteSpace(req.InitialPassword) ? "Student@123" : req.InitialPassword,
                MustChangePassword = true,
                IsActive = true
            };

            var fee = new FeeRecord
            {
                StudentId = req.SixDigitId,
                StudentName = req.FullName,
                ClassName = req.ClassName,
                Stream = req.Stream,
                TotalFees = req.Stream == "Science" ? 14500 : 11500,
                PaidAmount = 0
            };

            _students.Add(student);
            _users.Add(user);
            _fees.Add(fee);

            Persist();
            return student;
        }
    }

    public Student? UpdateStudent(Student student)
    {
        lock (_lock)
        {
            var existing = _students.FirstOrDefault(s => s.SixDigitId == student.SixDigitId);
            if (existing == null) return null;

            existing.FullName = student.FullName;
            existing.FatherName = student.FatherName;
            existing.MotherName = student.MotherName;
            existing.DateOfBirth = student.DateOfBirth;
            existing.Gender = student.Gender;
            existing.Mobile = student.Mobile;
            existing.Address = student.Address;
            existing.ClassName = student.ClassName;
            existing.Stream = student.Stream;
            existing.Division = student.Division;
            existing.RollNumber = student.RollNumber;
            existing.IsActive = student.IsActive;

            // Also update linked user display name
            var user = _users.FirstOrDefault(u => u.SixDigitId == student.SixDigitId);
            if (user != null)
            {
                user.Name = student.FullName;
                user.IsActive = student.IsActive;
            }

            Persist();
            return existing;
        }
    }

    public bool UpdateStudentPersonalDetails(string sixDigitId, UpdateStudentProfileRequest req)
    {
        lock (_lock)
        {
            var student = _students.FirstOrDefault(s => s.SixDigitId == sixDigitId);
            if (student == null) return false;
            student.Mobile = req.Mobile;
            student.Address = req.Address;
            Persist();
            return true;
        }
    }

    public bool DeactivateStudent(string sixDigitId)
    {
        lock (_lock)
        {
            var student = _students.FirstOrDefault(s => s.SixDigitId == sixDigitId);
            if (student == null) return false;
            student.IsActive = !student.IsActive;

            var user = _users.FirstOrDefault(u => u.SixDigitId == sixDigitId);
            if (user != null) user.IsActive = student.IsActive;

            Persist();
            return true;
        }
    }

    // --- Teachers ---
    public List<Teacher> GetAllTeachers()
    {
        lock (_lock)
        {
            return _teachers.ToList();
        }
    }

    public Teacher? GetTeacherById(string sixDigitId)
    {
        lock (_lock)
        {
            return _teachers.FirstOrDefault(t => t.SixDigitId == sixDigitId);
        }
    }

    public Teacher CreateTeacher(CreateTeacherRequest req)
    {
        lock (_lock)
        {
            if (_teachers.Any(t => t.SixDigitId == req.SixDigitId) || _users.Any(u => u.SixDigitId == req.SixDigitId))
            {
                throw new InvalidOperationException($"Six-digit ID {req.SixDigitId} already exists.");
            }

            var teacher = new Teacher
            {
                SixDigitId = req.SixDigitId,
                FullName = req.FullName,
                Qualification = req.Qualification,
                Designation = req.Designation,
                Mobile = req.Mobile,
                Email = req.Email,
                AssignedClasses = req.AssignedClasses ?? new(),
                AssignedSubjects = req.AssignedSubjects ?? new(),
                IsActive = true
            };

            var user = new User
            {
                Id = Guid.NewGuid().ToString(),
                SixDigitId = req.SixDigitId,
                Name = req.FullName,
                Email = req.Email,
                Role = UserRoles.Teacher,
                PasswordHash = string.IsNullOrWhiteSpace(req.InitialPassword) ? "Teacher@123" : req.InitialPassword,
                MustChangePassword = true,
                IsActive = true
            };

            _teachers.Add(teacher);
            _users.Add(user);
            Persist();
            return teacher;
        }
    }

    public Teacher? UpdateTeacher(Teacher teacher)
    {
        lock (_lock)
        {
            var existing = _teachers.FirstOrDefault(t => t.SixDigitId == teacher.SixDigitId);
            if (existing == null) return null;

            existing.FullName = teacher.FullName;
            existing.Qualification = teacher.Qualification;
            existing.Designation = teacher.Designation;
            existing.Mobile = teacher.Mobile;
            existing.Email = teacher.Email;
            existing.AssignedClasses = teacher.AssignedClasses;
            existing.AssignedSubjects = teacher.AssignedSubjects;
            existing.IsActive = teacher.IsActive;

            var user = _users.FirstOrDefault(u => u.SixDigitId == teacher.SixDigitId);
            if (user != null)
            {
                user.Name = teacher.FullName;
                user.Email = teacher.Email;
                user.IsActive = teacher.IsActive;
            }

            Persist();
            return existing;
        }
    }

    public bool DeactivateTeacher(string sixDigitId)
    {
        lock (_lock)
        {
            var teacher = _teachers.FirstOrDefault(t => t.SixDigitId == sixDigitId);
            if (teacher == null) return false;
            teacher.IsActive = !teacher.IsActive;

            var user = _users.FirstOrDefault(u => u.SixDigitId == sixDigitId);
            if (user != null) user.IsActive = teacher.IsActive;

            Persist();
            return true;
        }
    }

    // --- Subjects ---
    public List<Subject> GetAllSubjects(string? className = null, string? stream = null)
    {
        lock (_lock)
        {
            var list = _subjects.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(className))
                list = list.Where(s => s.ClassName.Equals(className, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(stream))
                list = list.Where(s => s.Stream.Equals(stream, StringComparison.OrdinalIgnoreCase));
            return list.ToList();
        }
    }

    public Subject CreateSubject(Subject subject)
    {
        lock (_lock)
        {
            _subjects.Add(subject);
            Persist();
            return subject;
        }
    }

    // --- Attendance ---
    public List<AttendanceRecord> GetAttendanceRecords(string? className, string? stream, string? date)
    {
        lock (_lock)
        {
            var list = _attendance.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(className))
                list = list.Where(a => a.ClassName.Equals(className, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(stream))
                list = list.Where(a => a.Stream.Equals(stream, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(date))
                list = list.Where(a => a.Date == date);
            return list.OrderByDescending(a => a.Date).ToList();
        }
    }

    public AttendanceRecord MarkAttendance(MarkAttendanceRequest req)
    {
        lock (_lock)
        {
            // Check duplicate attendance for same class, stream, division, subject, and date
            var existing = _attendance.FirstOrDefault(a =>
                a.Date == req.Date &&
                a.ClassName == req.ClassName &&
                a.Stream == req.Stream &&
                a.Division == req.Division &&
                a.SubjectCode == req.SubjectCode);

            if (existing != null)
            {
                // Update existing record
                existing.Entries = req.Entries;
                existing.SubmittedAt = DateTime.UtcNow;
                existing.AuditNote = $"Updated on {DateTime.UtcNow:yyyy-MM-dd HH:mm} by {req.TeacherName}";
                Persist();
                return existing;
            }

            var record = new AttendanceRecord
            {
                Id = Guid.NewGuid().ToString(),
                Date = req.Date,
                ClassName = req.ClassName,
                Stream = req.Stream,
                Division = req.Division,
                SubjectCode = req.SubjectCode,
                SubjectName = req.SubjectName,
                TeacherId = req.TeacherId,
                TeacherName = req.TeacherName,
                Entries = req.Entries,
                SubmittedAt = DateTime.UtcNow
            };

            _attendance.Add(record);
            Persist();
            return record;
        }
    }

    public (int TotalLectures, int AttendedLectures, double Percentage, List<AttendanceRecord> Records) GetStudentAttendance(string studentId)
    {
        lock (_lock)
        {
            var studentRecords = _attendance
                .Where(a => a.Entries.Any(e => e.StudentId == studentId))
                .ToList();

            int total = studentRecords.Count;
            if (total == 0) return (0, 0, 100.0, new List<AttendanceRecord>());

            int attended = studentRecords.Count(a =>
            {
                var entry = a.Entries.FirstOrDefault(e => e.StudentId == studentId);
                return entry != null && (entry.Status == "Present" || entry.Status == "Late");
            });

            double percentage = Math.Round((double)attended / total * 100.0, 1);
            return (total, attended, percentage, studentRecords);
        }
    }

    // --- Examinations & Results ---
    public List<Examination> GetAllExaminations()
    {
        lock (_lock)
        {
            return _examinations.ToList();
        }
    }

    public Examination CreateExamination(Examination exam)
    {
        lock (_lock)
        {
            exam.Id = Guid.NewGuid().ToString();
            _examinations.Add(exam);
            Persist();
            return exam;
        }
    }

    public bool PublishExamination(string examId, bool publish)
    {
        lock (_lock)
        {
            var exam = _examinations.FirstOrDefault(e => e.Id == examId);
            if (exam == null) return false;
            exam.IsPublished = publish;

            // Also update individual results
            foreach (var r in _results.Where(r => r.ExamId == examId))
            {
                r.IsPublished = publish;
            }

            Persist();
            return true;
        }
    }

    public List<ResultRecord> EnterMarks(EnterMarksRequest req)
    {
        lock (_lock)
        {
            var created = new List<ResultRecord>();
            foreach (var mark in req.Marks)
            {
                // Remove existing if any
                _results.RemoveAll(r => r.ExamId == req.ExamId && r.StudentId == mark.StudentId && r.SubjectCode == req.SubjectCode);

                double pct = (mark.MarksObtained / req.MaxMarks) * 100.0;
                string grade = pct >= 90 ? "O" : (pct >= 80 ? "A+" : (pct >= 70 ? "A" : (pct >= 60 ? "B+" : (pct >= 50 ? "B" : (pct >= 35 ? "C" : "F")))));

                var result = new ResultRecord
                {
                    Id = Guid.NewGuid().ToString(),
                    ExamId = req.ExamId,
                    ExamName = req.ExamName,
                    StudentId = mark.StudentId,
                    SubjectCode = req.SubjectCode,
                    SubjectName = req.SubjectName,
                    MarksObtained = mark.MarksObtained,
                    MaxMarks = req.MaxMarks,
                    Grade = grade,
                    IsPublished = !req.IsDraft,
                    EnteredBy = req.EnteredBy
                };
                _results.Add(result);
                created.Add(result);
            }

            Persist();
            return created;
        }
    }

    public List<ResultRecord> GetStudentResults(string studentId)
    {
        lock (_lock)
        {
            return _results.Where(r => r.StudentId == studentId && r.IsPublished).ToList();
        }
    }

    public List<ResultRecord> GetExamResults(string examId, string? subjectCode = null)
    {
        lock (_lock)
        {
            var list = _results.Where(r => r.ExamId == examId);
            if (!string.IsNullOrWhiteSpace(subjectCode))
                list = list.Where(r => r.SubjectCode == subjectCode);
            return list.ToList();
        }
    }

    // --- Fees ---
    public List<FeeRecord> GetAllFees()
    {
        lock (_lock)
        {
            return _fees.ToList();
        }
    }

    public FeeRecord? GetStudentFees(string studentId)
    {
        lock (_lock)
        {
            return _fees.FirstOrDefault(f => f.StudentId == studentId);
        }
    }

    public FeeTransaction RecordFeePayment(RecordPaymentRequest req)
    {
        lock (_lock)
        {
            var fee = _fees.FirstOrDefault(f => f.StudentId == req.StudentId);
            if (fee == null)
            {
                var student = _students.FirstOrDefault(s => s.SixDigitId == req.StudentId);
                fee = new FeeRecord
                {
                    StudentId = req.StudentId,
                    StudentName = student?.FullName ?? "Unknown",
                    ClassName = student?.ClassName ?? "Class XII",
                    Stream = student?.Stream ?? "Science",
                    TotalFees = 14500,
                    PaidAmount = 0
                };
                _fees.Add(fee);
            }

            var txn = new FeeTransaction
            {
                TransactionId = $"TXN-{DateTime.UtcNow:yyyyMMdd}-{Random.Shared.Next(1000, 9999)}",
                ReceiptNo = $"MBJC/REC/26/{Random.Shared.Next(100, 999)}",
                Date = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                Amount = req.Amount,
                PaymentMode = req.PaymentMode,
                InstallmentNo = req.InstallmentNo,
                Remarks = req.Remarks,
                CollectedBy = req.CollectedBy
            };

            fee.PaidAmount += req.Amount;
            fee.Transactions.Add(txn);

            Persist();
            return txn;
        }
    }

    // --- Timetable ---
    public List<TimetableEntry> GetTimetable(string? className, string? stream, string? division, string? teacherName = null)
    {
        lock (_lock)
        {
            var list = _timetables.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(className))
                list = list.Where(t => t.ClassName.Equals(className, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(stream))
                list = list.Where(t => t.Stream.Equals(stream, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(division))
                list = list.Where(t => t.Division.Equals(division, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(teacherName))
                list = list.Where(t => t.TeacherName.ToLower().Contains(teacherName.ToLower()));

            return list.OrderBy(t => t.PeriodNumber).ToList();
        }
    }

    public void SaveTimetable(List<TimetableEntry> entries)
    {
        lock (_lock)
        {
            if (entries.Any())
            {
                var first = entries.First();
                _timetables.RemoveAll(t => t.ClassName == first.ClassName && t.Stream == first.Stream && t.Division == first.Division);
                _timetables.AddRange(entries);
                Persist();
            }
        }
    }

    // --- Notices ---
    public List<Notice> GetNotices(string? targetAudience = null)
    {
        lock (_lock)
        {
            var list = _notices.Where(n => n.IsActive);
            if (!string.IsNullOrWhiteSpace(targetAudience))
            {
                list = list.Where(n => n.TargetAudience == "All Students" || n.TargetAudience.Equals(targetAudience, StringComparison.OrdinalIgnoreCase));
            }
            return list.OrderByDescending(n => n.PublishedDate).ToList();
        }
    }

    public Notice CreateNotice(CreateNoticeRequest req)
    {
        lock (_lock)
        {
            var notice = new Notice
            {
                Id = Guid.NewGuid().ToString(),
                Title = req.Title,
                Content = req.Content,
                Category = req.Category,
                TargetAudience = req.TargetAudience,
                AttachmentUrl = req.AttachmentUrl,
                PostedBy = req.PostedBy,
                IsUrgent = req.IsUrgent,
                PublishedDate = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                IsActive = true
            };
            _notices.Add(notice);
            Persist();
            return notice;
        }
    }

    public bool UpdateNotice(Notice notice)
    {
        lock (_lock)
        {
            var existing = _notices.FirstOrDefault(n => n.Id == notice.Id);
            if (existing == null) return false;
            existing.Title = notice.Title;
            existing.Content = notice.Content;
            existing.Category = notice.Category;
            existing.TargetAudience = notice.TargetAudience;
            existing.IsUrgent = notice.IsUrgent;
            existing.IsActive = notice.IsActive;
            Persist();
            return true;
        }
    }

    public bool DeleteNotice(string noticeId)
    {
        lock (_lock)
        {
            var count = _notices.RemoveAll(n => n.Id == noticeId);
            Persist();
            return count > 0;
        }
    }

    // --- Summaries ---
    public DashboardSummary GetAdminDashboardSummary()
    {
        lock (_lock)
        {
            int totalStudents = _students.Count(s => s.IsActive);
            int totalTeachers = _teachers.Count(t => t.IsActive);
            int classXI = _students.Count(s => s.ClassName == "Class XI" && s.IsActive);
            int classXII = _students.Count(s => s.ClassName == "Class XII" && s.IsActive);

            decimal totalCollected = _fees.Sum(f => f.PaidAmount);
            decimal totalPending = _fees.Sum(f => f.RemainingFees);

            // Compute today's or latest attendance
            var latestDate = _attendance.OrderByDescending(a => a.Date).FirstOrDefault()?.Date ?? DateTime.UtcNow.ToString("yyyy-MM-dd");
            var dayAttendance = _attendance.Where(a => a.Date == latestDate).ToList();
            double attPct = 89.5;
            if (dayAttendance.Any())
            {
                var allEntries = dayAttendance.SelectMany(a => a.Entries).ToList();
                if (allEntries.Any())
                {
                    attPct = Math.Round((double)allEntries.Count(e => e.Status == "Present" || e.Status == "Late") / allEntries.Count * 100.0, 1);
                }
            }

            return new DashboardSummary
            {
                TotalStudents = totalStudents,
                TotalTeachers = totalTeachers,
                ClassXIStudents = classXI,
                ClassXIIStudents = classXII,
                TodayAttendancePercentage = attPct,
                TotalCollectedFees = totalCollected,
                TotalPendingFees = totalPending,
                RecentNotices = _notices.OrderByDescending(n => n.PublishedDate).Take(3).ToList()
            };
        }
    }

    public object GetTeacherDashboardSummary(string teacherId)
    {
        lock (_lock)
        {
            var teacher = _teachers.FirstOrDefault(t => t.SixDigitId == teacherId);
            var assignedClasses = teacher?.AssignedClasses ?? new List<string> { "Class XI Science", "Class XII Science" };
            var assignedSubjects = teacher?.AssignedSubjects ?? new List<string> { "Physics (PHY101)" };

            var studentsInClass = _students.Count(s => s.IsActive && s.ClassName == "Class XII");
            var todayLectures = _timetables.Count(t => t.DayOfWeek == DateTime.UtcNow.DayOfWeek.ToString() && t.TeacherName.Contains(teacher?.FullName ?? "Kendre"));

            var recentAttendancePending = !_attendance.Any(a => a.Date == DateTime.UtcNow.ToString("yyyy-MM-dd") && a.TeacherId == teacherId);

            return new
            {
                Teacher = teacher,
                AssignedClassesCount = assignedClasses.Count,
                AssignedSubjectsCount = assignedSubjects.Count,
                TotalStudents = studentsInClass,
                TodayLectures = Math.Max(2, todayLectures),
                AttendancePendingToday = recentAttendancePending,
                RecentNotices = _notices.Take(3).ToList()
            };
        }
    }

    public object GetStudentDashboardSummary(string studentId)
    {
        lock (_lock)
        {
            var student = _students.FirstOrDefault(s => s.SixDigitId == studentId);
            var att = GetStudentAttendance(studentId);
            var fee = GetStudentFees(studentId);
            var results = GetStudentResults(studentId);
            var subjects = _subjects.Where(s => s.ClassName == (student?.ClassName ?? "Class XII") && s.Stream == (student?.Stream ?? "Science")).ToList();
            var dayOfWeek = DateTime.UtcNow.DayOfWeek.ToString();
            var todayTimetable = _timetables.Where(t => t.DayOfWeek == (dayOfWeek == "Sunday" ? "Monday" : dayOfWeek) && t.ClassName == (student?.ClassName ?? "Class XII")).OrderBy(t => t.PeriodNumber).ToList();

            return new
            {
                Student = student,
                AttendancePercentage = att.Percentage,
                TotalLectures = att.TotalLectures,
                AttendedLectures = att.AttendedLectures,
                TotalSubjects = subjects.Count,
                LatestResult = results.OrderByDescending(r => r.ExamName).FirstOrDefault(),
                PendingFees = fee?.RemainingFees ?? 0,
                TotalFees = fee?.TotalFees ?? 14500,
                PaidFees = fee?.PaidAmount ?? 0,
                Subjects = subjects,
                TodayTimetable = todayTimetable,
                RecentResults = results.Take(6).ToList(),
                RecentNotices = _notices.Where(n => n.TargetAudience == "All Students" || n.TargetAudience == student?.ClassName).Take(3).ToList()
            };
        }
    }
}

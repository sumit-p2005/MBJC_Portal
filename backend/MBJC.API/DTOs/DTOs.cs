using MBJC.API.Models;

namespace MBJC.API.DTOs;

public class LoginRequest
{
    public string SixDigitId { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string SelectedRole { get; set; } = string.Empty;
    public bool RememberMe { get; set; }
}

public class LoginResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
    public string? FirebaseCustomToken { get; set; }
    public string? FirebaseUid { get; set; }
    public User? User { get; set; }
    public object? Profile { get; set; }
    public bool MustChangePassword { get; set; }
}

public class ChangePasswordRequest
{
    public string SixDigitId { get; set; } = string.Empty;
    public string CurrentPassword { get; set; } = string.Empty;
    public string NewPassword { get; set; } = string.Empty;
    public string ConfirmPassword { get; set; } = string.Empty;
}

public class MarkAttendanceRequest
{
    public string Date { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public string Division { get; set; } = "A";
    public string SubjectCode { get; set; } = string.Empty;
    public string SubjectName { get; set; } = string.Empty;
    public string TeacherId { get; set; } = string.Empty;
    public string TeacherName { get; set; } = string.Empty;
    public List<StudentAttendanceEntry> Entries { get; set; } = new();
}

public class StudentMarksEntry
{
    public string StudentId { get; set; } = string.Empty;
    public string StudentName { get; set; } = string.Empty;
    public string RollNumber { get; set; } = string.Empty;
    public double MarksObtained { get; set; }
    public string Remarks { get; set; } = string.Empty;
}

public class EnterMarksRequest
{
    public string ExamId { get; set; } = string.Empty;
    public string ExamName { get; set; } = string.Empty;
    public string SubjectCode { get; set; } = string.Empty;
    public string SubjectName { get; set; } = string.Empty;
    public double MaxMarks { get; set; } = 100;
    public string EnteredBy { get; set; } = string.Empty;
    public bool IsDraft { get; set; } = false;
    public List<StudentMarksEntry> Marks { get; set; } = new();
}

public class RecordPaymentRequest
{
    public string StudentId { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string PaymentMode { get; set; } = "Cash";
    public int InstallmentNo { get; set; } = 1;
    public string Remarks { get; set; } = string.Empty;
    public string CollectedBy { get; set; } = "Principal Office";
}

public class CreateStudentRequest
{
    public string SixDigitId { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string FatherName { get; set; } = string.Empty;
    public string MotherName { get; set; } = string.Empty;
    public string DateOfBirth { get; set; } = string.Empty;
    public string Gender { get; set; } = "Male";
    public string Mobile { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public string Division { get; set; } = "A";
    public string RollNumber { get; set; } = string.Empty;
    public string AcademicYear { get; set; } = "2026-2027";
    public string InitialPassword { get; set; } = "Student@123";
}

public class UpdateStudentProfileRequest
{
    public string Mobile { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
}

public class CreateTeacherRequest
{
    public string SixDigitId { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Qualification { get; set; } = string.Empty;
    public string Designation { get; set; } = "Lecturer";
    public string Mobile { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public List<string> AssignedClasses { get; set; } = new();
    public List<string> AssignedSubjects { get; set; } = new();
    public string InitialPassword { get; set; } = "Teacher@123";
}

public class CreateNoticeRequest
{
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = "General";
    public string TargetAudience { get; set; } = "All Students";
    public string AttachmentUrl { get; set; } = string.Empty;
    public string PostedBy { get; set; } = "Principal Office";
    public bool IsUrgent { get; set; }
}

public class DashboardSummary
{
    public int TotalStudents { get; set; }
    public int TotalTeachers { get; set; }
    public int ClassXIStudents { get; set; }
    public int ClassXIIStudents { get; set; }
    public double TodayAttendancePercentage { get; set; }
    public decimal TotalPendingFees { get; set; }
    public decimal TotalCollectedFees { get; set; }
    public List<Notice> RecentNotices { get; set; } = new();
}

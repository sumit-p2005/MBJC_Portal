using System.Text.Json.Serialization;

namespace MBJC.API.Models;

public static class UserRoles
{
    public const string Student = "Student";
    public const string Teacher = "Teacher";
    public const string Admin = "Admin";
}

public class User
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string SixDigitId { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = UserRoles.Student;
    public string PasswordHash { get; set; } = string.Empty;
    public bool MustChangePassword { get; set; } = false;
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastLogin { get; set; }
}

public class Student
{
    public string SixDigitId { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string FatherName { get; set; } = string.Empty;
    public string MotherName { get; set; } = string.Empty;
    public string DateOfBirth { get; set; } = string.Empty;
    public string Gender { get; set; } = "Male";
    public string Mobile { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string ClassName { get; set; } = "Class XII"; // Class XI or Class XII
    public string Stream { get; set; } = "Science";      // Science, Commerce, Arts
    public string Division { get; set; } = "A";          // A, B, C
    public string RollNumber { get; set; } = string.Empty;
    public string AcademicYear { get; set; } = "2026-2027";
    public string ProfileImage { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
    public string AdmissionDate { get; set; } = "2026-06-15";
}

public class Teacher
{
    public string SixDigitId { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Qualification { get; set; } = string.Empty;
    public string Designation { get; set; } = "Lecturer";
    public string Mobile { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public List<string> AssignedClasses { get; set; } = new();
    public List<string> AssignedSubjects { get; set; } = new();
    public bool IsActive { get; set; } = true;
}

public class Subject
{
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public string TeacherId { get; set; } = string.Empty;
    public string TeacherName { get; set; } = string.Empty;
    public int MaxMarks { get; set; } = 100;
    public string SubjectType { get; set; } = "Compulsory"; // Compulsory, Elective, Practical
}

public class StudentAttendanceEntry
{
    public string StudentId { get; set; } = string.Empty;
    public string StudentName { get; set; } = string.Empty;
    public string RollNumber { get; set; } = string.Empty;
    public string Status { get; set; } = "Present"; // Present, Absent, Late
    public string Remarks { get; set; } = string.Empty;
}

public class AttendanceRecord
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Date { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public string Division { get; set; } = "A";
    public string SubjectCode { get; set; } = string.Empty;
    public string SubjectName { get; set; } = string.Empty;
    public string TeacherId { get; set; } = string.Empty;
    public string TeacherName { get; set; } = string.Empty;
    public List<StudentAttendanceEntry> Entries { get; set; } = new();
    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;
    public string? AuditNote { get; set; }
}

public class Examination
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Name { get; set; } = string.Empty; // e.g. "Unit Test 1", "Terminal Exam", "Annual Board Exam"
    public string ExamType { get; set; } = "Unit Test";
    public string ClassName { get; set; } = "Class XII";
    public string AcademicYear { get; set; } = "2026-2027";
    public string StartDate { get; set; } = string.Empty;
    public string EndDate { get; set; } = string.Empty;
    public bool IsPublished { get; set; } = true;
}

public class ResultRecord
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string ExamId { get; set; } = string.Empty;
    public string ExamName { get; set; } = string.Empty;
    public string StudentId { get; set; } = string.Empty;
    public string SubjectCode { get; set; } = string.Empty;
    public string SubjectName { get; set; } = string.Empty;
    public double MarksObtained { get; set; }
    public double MaxMarks { get; set; } = 100;
    public string Grade { get; set; } = "A";
    public bool IsPublished { get; set; } = true;
    public string EnteredBy { get; set; } = string.Empty;
}

public class FeeTransaction
{
    public string TransactionId { get; set; } = Guid.NewGuid().ToString();
    public string ReceiptNo { get; set; } = string.Empty;
    public string Date { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public decimal Amount { get; set; }
    public string PaymentMode { get; set; } = "Cash"; // Cash, Cheque, DD, Bank Transfer
    public int InstallmentNo { get; set; } = 1;
    public string Remarks { get; set; } = string.Empty;
    public string CollectedBy { get; set; } = "Principal Office";
}

public class FeeRecord
{
    public string StudentId { get; set; } = string.Empty;
    public string StudentName { get; set; } = string.Empty;
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public decimal TotalFees { get; set; } = 12500;
    public decimal ConcessionAmount { get; set; } = 0;
    public decimal PaidAmount { get; set; } = 0;
    public decimal RemainingFees => Math.Max(0, (TotalFees - ConcessionAmount) - PaidAmount);
    public string Status => RemainingFees <= 0 ? "Paid" : (PaidAmount > 0 ? "Partial" : "Pending");
    public List<FeeTransaction> Transactions { get; set; } = new();
}

public class TimetableEntry
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string DayOfWeek { get; set; } = "Monday"; // Monday - Saturday
    public int PeriodNumber { get; set; } = 1;
    public string TimeSlot { get; set; } = "10:30 AM - 11:15 AM";
    public string ClassName { get; set; } = "Class XII";
    public string Stream { get; set; } = "Science";
    public string Division { get; set; } = "A";
    public string SubjectCode { get; set; } = string.Empty;
    public string SubjectName { get; set; } = string.Empty;
    public string TeacherName { get; set; } = string.Empty;
    public string RoomNo { get; set; } = "Room 102";
}

public class Notice
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = "General"; // General, Examination, Holiday, Fees, Important Circular
    public string TargetAudience { get; set; } = "All Students"; // All Students, Class XI, Class XII, Teachers
    public string AttachmentUrl { get; set; } = string.Empty;
    public string PublishedDate { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public string PostedBy { get; set; } = "Principal Office";
    public bool IsActive { get; set; } = true;
    public bool IsUrgent { get; set; } = false;
}

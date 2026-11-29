using MBJC.API.DTOs;
using MBJC.API.Models;

namespace MBJC.API.Services;

public interface IDataRepository
{
    // Auth & Users
    User? GetUserBySixDigitId(string sixDigitId);
    bool ValidateUserPassword(string sixDigitId, string password);
    bool ChangePassword(string sixDigitId, string newPassword);
    bool ResetPassword(string sixDigitId, string newPassword);
    User CreateUser(User user);
    List<User> GetAllUsers();

    // Students
    List<Student> GetAllStudents(string? className = null, string? stream = null, string? query = null);
    Student? GetStudentById(string sixDigitId);
    Student CreateStudent(CreateStudentRequest req);
    Student? UpdateStudent(Student student);
    bool UpdateStudentPersonalDetails(string sixDigitId, UpdateStudentProfileRequest req);
    bool DeactivateStudent(string sixDigitId);

    // Teachers
    List<Teacher> GetAllTeachers();
    Teacher? GetTeacherById(string sixDigitId);
    Teacher CreateTeacher(CreateTeacherRequest req);
    Teacher? UpdateTeacher(Teacher teacher);
    bool DeactivateTeacher(string sixDigitId);

    // Subjects
    List<Subject> GetAllSubjects(string? className = null, string? stream = null);
    Subject CreateSubject(Subject subject);

    // Attendance
    List<AttendanceRecord> GetAttendanceRecords(string? className, string? stream, string? date);
    AttendanceRecord MarkAttendance(MarkAttendanceRequest req);
    (int TotalLectures, int AttendedLectures, double Percentage, List<AttendanceRecord> Records) GetStudentAttendance(string studentId);

    // Examinations & Results
    List<Examination> GetAllExaminations();
    Examination CreateExamination(Examination exam);
    bool PublishExamination(string examId, bool publish);
    List<ResultRecord> EnterMarks(EnterMarksRequest req);
    List<ResultRecord> GetStudentResults(string studentId);
    List<ResultRecord> GetExamResults(string examId, string? subjectCode = null);

    // Fees
    List<FeeRecord> GetAllFees();
    FeeRecord? GetStudentFees(string studentId);
    FeeTransaction RecordFeePayment(RecordPaymentRequest req);

    // Timetable
    List<TimetableEntry> GetTimetable(string? className, string? stream, string? division, string? teacherName = null);
    void SaveTimetable(List<TimetableEntry> entries);

    // Notices
    List<Notice> GetNotices(string? targetAudience = null);
    Notice CreateNotice(CreateNoticeRequest req);
    bool UpdateNotice(Notice notice);
    bool DeleteNotice(string noticeId);

    // Dashboard Summaries
    DashboardSummary GetAdminDashboardSummary();
    object GetTeacherDashboardSummary(string teacherId);
    object GetStudentDashboardSummary(string studentId);
}

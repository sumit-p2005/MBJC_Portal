using MBJC.API.Models;

namespace MBJC.API.Data;

public static class SeedData
{
    public static List<User> GetUsers()
    {
        return new List<User>
        {
            new User
            {
                Id = "usr-admin-1",
                SixDigitId = "999999",
                Name = "Dr. S. B. Patil",
                Email = "principal@mbjc.edu.in",
                Role = UserRoles.Admin,
                PasswordHash = "Admin@123", // In demo mode, verified directly or hashed
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 1)
            },
            new User
            {
                Id = "usr-teacher-1",
                SixDigitId = "225001",
                Name = "Prof. R. K. Kendre",
                Email = "prof.kendre@mbjc.edu.in",
                Role = UserRoles.Teacher,
                PasswordHash = "Teacher@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 1)
            },
            new User
            {
                Id = "usr-teacher-2",
                SixDigitId = "225002",
                Name = "Prof. S. M. Deshmukh",
                Email = "prof.deshmukh@mbjc.edu.in",
                Role = UserRoles.Teacher,
                PasswordHash = "Teacher@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 1)
            },
            new User
            {
                Id = "usr-student-1",
                SixDigitId = "125001",
                Name = "Rohan Kendre",
                Email = "rohan.kendre@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = "Student@123",
                MustChangePassword = true, // REQUIRED by prompt: first student login requires password change!
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 15)
            },
            new User
            {
                Id = "usr-student-2",
                SixDigitId = "125002",
                Name = "Pooja Deshmukh",
                Email = "pooja.d@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = "Student@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 15)
            },
            new User
            {
                Id = "usr-student-3",
                SixDigitId = "125003",
                Name = "Amit Jadhav",
                Email = "amit.jadhav@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = "Student@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 15)
            },
            new User
            {
                Id = "usr-student-4",
                SixDigitId = "125004",
                Name = "Sneha Shinde",
                Email = "sneha.shinde@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = "Student@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 15)
            },
            new User
            {
                Id = "usr-student-5",
                SixDigitId = "125005",
                Name = "Vaibhav Patil",
                Email = "vaibhav.patil@student.mbjc.edu.in",
                Role = UserRoles.Student,
                PasswordHash = "Student@123",
                MustChangePassword = false,
                IsActive = true,
                CreatedAt = new DateTime(2026, 6, 15)
            }
        };
    }

    public static List<Student> GetStudents()
    {
        return new List<Student>
        {
            new Student
            {
                SixDigitId = "125001",
                FullName = "Rohan Kendre",
                FatherName = "Kishor Kendre",
                MotherName = "Sunita Kendre",
                DateOfBirth = "2008-04-12",
                Gender = "Male",
                Mobile = "+91 98223 45678",
                Address = "At Post Devnandra, Taluka Pathri, Dist. Parbhani - 431506",
                ClassName = "Class XII",
                Stream = "Science",
                Division = "A",
                RollNumber = "12101",
                AcademicYear = "2026-2027",
                ProfileImage = "",
                IsActive = true,
                AdmissionDate = "2025-06-20"
            },
            new Student
            {
                SixDigitId = "125002",
                FullName = "Pooja Deshmukh",
                FatherName = "Rajesh Deshmukh",
                MotherName = "Mangal Deshmukh",
                DateOfBirth = "2008-09-24",
                Gender = "Female",
                Mobile = "+91 94215 87654",
                Address = "Shivaji Nagar, Pathri, Dist. Parbhani - 431506",
                ClassName = "Class XII",
                Stream = "Commerce",
                Division = "A",
                RollNumber = "12201",
                AcademicYear = "2026-2027",
                ProfileImage = "",
                IsActive = true,
                AdmissionDate = "2025-06-22"
            },
            new Student
            {
                SixDigitId = "125003",
                FullName = "Amit Jadhav",
                FatherName = "Bhagwan Jadhav",
                MotherName = "Laxmi Jadhav",
                DateOfBirth = "2009-02-18",
                Gender = "Male",
                Mobile = "+91 98812 34567",
                Address = "Old Mondha, Pathri Road, Devnandra - 431506",
                ClassName = "Class XI",
                Stream = "Science",
                Division = "A",
                RollNumber = "11101",
                AcademicYear = "2026-2027",
                ProfileImage = "",
                IsActive = true,
                AdmissionDate = "2026-06-18"
            },
            new Student
            {
                SixDigitId = "125004",
                FullName = "Sneha Shinde",
                FatherName = "Maroti Shinde",
                MotherName = "Kavita Shinde",
                DateOfBirth = "2009-07-05",
                Gender = "Female",
                Mobile = "+91 97654 32109",
                Address = "Near Gram Panchayat, Devnandra - 431506",
                ClassName = "Class XI",
                Stream = "Arts",
                Division = "A",
                RollNumber = "11301",
                AcademicYear = "2026-2027",
                ProfileImage = "",
                IsActive = true,
                AdmissionDate = "2026-06-20"
            },
            new Student
            {
                SixDigitId = "125005",
                FullName = "Vaibhav Patil",
                FatherName = "Sudhir Patil",
                MotherName = "Rekha Patil",
                DateOfBirth = "2008-11-30",
                Gender = "Male",
                Mobile = "+91 98501 23456",
                Address = "Station Road, Sailu - Pathri Link Road - 431506",
                ClassName = "Class XII",
                Stream = "Science",
                Division = "A",
                RollNumber = "12102",
                AcademicYear = "2026-2027",
                ProfileImage = "",
                IsActive = true,
                AdmissionDate = "2025-06-20"
            }
        };
    }

    public static List<Teacher> GetTeachers()
    {
        return new List<Teacher>
        {
            new Teacher
            {
                SixDigitId = "225001",
                FullName = "Prof. R. K. Kendre",
                Qualification = "M.Sc. (Physics), B.Ed.",
                Designation = "Senior Lecturer & HOD",
                Mobile = "+91 94221 65432",
                Email = "prof.kendre@mbjc.edu.in",
                AssignedClasses = new List<string> { "Class XI Science", "Class XII Science" },
                AssignedSubjects = new List<string> { "Physics (PHY101)", "Mathematics (MTH101)" },
                IsActive = true
            },
            new Teacher
            {
                SixDigitId = "225002",
                FullName = "Prof. S. M. Deshmukh",
                Qualification = "M.Sc. (Chemistry), M.Phil",
                Designation = "Lecturer",
                Mobile = "+91 94234 56789",
                Email = "prof.deshmukh@mbjc.edu.in",
                AssignedClasses = new List<string> { "Class XI Science", "Class XII Science" },
                AssignedSubjects = new List<string> { "Chemistry (CHE101)", "Biology (BIO101)" },
                IsActive = true
            },
            new Teacher
            {
                SixDigitId = "225003",
                FullName = "Prof. V. N. Kulkarni",
                Qualification = "M.Com., M.A. (Economics), B.Ed.",
                Designation = "Senior Lecturer",
                Mobile = "+91 98230 11223",
                Email = "prof.kulkarni@mbjc.edu.in",
                AssignedClasses = new List<string> { "Class XI Commerce", "Class XII Commerce" },
                AssignedSubjects = new List<string> { "Book Keeping & Accountancy (BKA101)", "Economics (ECO101)" },
                IsActive = true
            }
        };
    }

    public static List<Subject> GetSubjects()
    {
        return new List<Subject>
        {
            new Subject { Code = "PHY101", Name = "Physics", ClassName = "Class XII", Stream = "Science", TeacherId = "225001", TeacherName = "Prof. R. K. Kendre", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "CHE101", Name = "Chemistry", ClassName = "Class XII", Stream = "Science", TeacherId = "225002", TeacherName = "Prof. S. M. Deshmukh", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "MTH101", Name = "Mathematics & Statistics", ClassName = "Class XII", Stream = "Science", TeacherId = "225001", TeacherName = "Prof. R. K. Kendre", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "BIO101", Name = "Biology", ClassName = "Class XII", Stream = "Science", TeacherId = "225002", TeacherName = "Prof. S. M. Deshmukh", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "ENG101", Name = "English", ClassName = "Class XII", Stream = "Science", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "MAR101", Name = "Marathi", ClassName = "Class XII", Stream = "Science", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },

            new Subject { Code = "BKA101", Name = "Book Keeping & Accountancy", ClassName = "Class XII", Stream = "Commerce", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "ECO101", Name = "Economics", ClassName = "Class XII", Stream = "Commerce", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "OCM101", Name = "Organization of Commerce", ClassName = "Class XII", Stream = "Commerce", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },

            new Subject { Code = "HIS101", Name = "History", ClassName = "Class XI", Stream = "Arts", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" },
            new Subject { Code = "POL101", Name = "Political Science", ClassName = "Class XI", Stream = "Arts", TeacherId = "225003", TeacherName = "Prof. V. N. Kulkarni", MaxMarks = 100, SubjectType = "Compulsory" }
        };
    }

    public static List<AttendanceRecord> GetAttendanceRecords()
    {
        return new List<AttendanceRecord>
        {
            new AttendanceRecord
            {
                Id = "att-1",
                Date = "2026-11-28",
                ClassName = "Class XII",
                Stream = "Science",
                Division = "A",
                SubjectCode = "PHY101",
                SubjectName = "Physics",
                TeacherId = "225001",
                TeacherName = "Prof. R. K. Kendre",
                Entries = new List<StudentAttendanceEntry>
                {
                    new StudentAttendanceEntry { StudentId = "125001", StudentName = "Rohan Kendre", RollNumber = "12101", Status = "Present", Remarks = "Good participation" },
                    new StudentAttendanceEntry { StudentId = "125005", StudentName = "Vaibhav Patil", RollNumber = "12102", Status = "Present", Remarks = "" }
                }
            },
            new AttendanceRecord
            {
                Id = "att-2",
                Date = "2026-11-27",
                ClassName = "Class XII",
                Stream = "Science",
                Division = "A",
                SubjectCode = "CHE101",
                SubjectName = "Chemistry",
                TeacherId = "225002",
                TeacherName = "Prof. S. M. Deshmukh",
                Entries = new List<StudentAttendanceEntry>
                {
                    new StudentAttendanceEntry { StudentId = "125001", StudentName = "Rohan Kendre", RollNumber = "12101", Status = "Present", Remarks = "Lab experiment" },
                    new StudentAttendanceEntry { StudentId = "125005", StudentName = "Vaibhav Patil", RollNumber = "12102", Status = "Late", Remarks = "Bus delay" }
                }
            },
            new AttendanceRecord
            {
                Id = "att-3",
                Date = "2026-11-26",
                ClassName = "Class XII",
                Stream = "Science",
                Division = "A",
                SubjectCode = "MTH101",
                SubjectName = "Mathematics & Statistics",
                TeacherId = "225001",
                TeacherName = "Prof. R. K. Kendre",
                Entries = new List<StudentAttendanceEntry>
                {
                    new StudentAttendanceEntry { StudentId = "125001", StudentName = "Rohan Kendre", RollNumber = "12101", Status = "Present", Remarks = "" },
                    new StudentAttendanceEntry { StudentId = "125005", StudentName = "Vaibhav Patil", RollNumber = "12102", Status = "Absent", Remarks = "Medical leave" }
                }
            }
        };
    }

    public static List<Examination> GetExaminations()
    {
        return new List<Examination>
        {
            new Examination
            {
                Id = "exam-1",
                Name = "First Unit Test (2026)",
                ExamType = "Unit Test",
                ClassName = "Class XII",
                AcademicYear = "2026-2027",
                StartDate = "2026-08-10",
                EndDate = "2026-08-16",
                IsPublished = true
            },
            new Examination
            {
                Id = "exam-2",
                Name = "Terminal Examination (Mid-Term)",
                ExamType = "Terminal Examination",
                ClassName = "Class XII",
                AcademicYear = "2026-2027",
                StartDate = "2026-10-15",
                EndDate = "2026-10-24",
                IsPublished = true
            },
            new Examination
            {
                Id = "exam-3",
                Name = "Second Unit Test (HSC Prep)",
                ExamType = "Unit Test",
                ClassName = "Class XII",
                AcademicYear = "2026-2027",
                StartDate = "2026-12-08",
                EndDate = "2026-12-14",
                IsPublished = false
            }
        };
    }

    public static List<ResultRecord> GetResults()
    {
        return new List<ResultRecord>
        {
            // Rohan Kendre - Unit Test 1
            new ResultRecord { ExamId = "exam-1", ExamName = "First Unit Test (2026)", StudentId = "125001", SubjectCode = "PHY101", SubjectName = "Physics", MarksObtained = 23, MaxMarks = 25, Grade = "A+", IsPublished = true, EnteredBy = "Prof. R. K. Kendre" },
            new ResultRecord { ExamId = "exam-1", ExamName = "First Unit Test (2026)", StudentId = "125001", SubjectCode = "CHE101", SubjectName = "Chemistry", MarksObtained = 22, MaxMarks = 25, Grade = "A", IsPublished = true, EnteredBy = "Prof. S. M. Deshmukh" },
            new ResultRecord { ExamId = "exam-1", ExamName = "First Unit Test (2026)", StudentId = "125001", SubjectCode = "MTH101", SubjectName = "Mathematics & Statistics", MarksObtained = 24, MaxMarks = 25, Grade = "A+", IsPublished = true, EnteredBy = "Prof. R. K. Kendre" },
            new ResultRecord { ExamId = "exam-1", ExamName = "First Unit Test (2026)", StudentId = "125001", SubjectCode = "BIO101", SubjectName = "Biology", MarksObtained = 21, MaxMarks = 25, Grade = "A", IsPublished = true, EnteredBy = "Prof. S. M. Deshmukh" },
            new ResultRecord { ExamId = "exam-1", ExamName = "First Unit Test (2026)", StudentId = "125001", SubjectCode = "ENG101", SubjectName = "English", MarksObtained = 20, MaxMarks = 25, Grade = "A", IsPublished = true, EnteredBy = "Prof. V. N. Kulkarni" },

            // Rohan Kendre - Terminal Exam
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "PHY101", SubjectName = "Physics", MarksObtained = 82, MaxMarks = 100, Grade = "A+", IsPublished = true, EnteredBy = "Prof. R. K. Kendre" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "CHE101", SubjectName = "Chemistry", MarksObtained = 85, MaxMarks = 100, Grade = "A+", IsPublished = true, EnteredBy = "Prof. S. M. Deshmukh" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "MTH101", SubjectName = "Mathematics & Statistics", MarksObtained = 91, MaxMarks = 100, Grade = "O", IsPublished = true, EnteredBy = "Prof. R. K. Kendre" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "BIO101", SubjectName = "Biology", MarksObtained = 79, MaxMarks = 100, Grade = "A", IsPublished = true, EnteredBy = "Prof. S. M. Deshmukh" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "ENG101", SubjectName = "English", MarksObtained = 80, MaxMarks = 100, Grade = "A", IsPublished = true, EnteredBy = "Prof. V. N. Kulkarni" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125001", SubjectCode = "MAR101", SubjectName = "Marathi", MarksObtained = 88, MaxMarks = 100, Grade = "A+", IsPublished = true, EnteredBy = "Prof. V. N. Kulkarni" },

            // Vaibhav Patil - Terminal Exam
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125005", SubjectCode = "PHY101", SubjectName = "Physics", MarksObtained = 71, MaxMarks = 100, Grade = "B+", IsPublished = true, EnteredBy = "Prof. R. K. Kendre" },
            new ResultRecord { ExamId = "exam-2", ExamName = "Terminal Examination (Mid-Term)", StudentId = "125005", SubjectCode = "CHE101", SubjectName = "Chemistry", MarksObtained = 68, MaxMarks = 100, Grade = "B", IsPublished = true, EnteredBy = "Prof. S. M. Deshmukh" }
        };
    }

    public static List<FeeRecord> GetFeeRecords()
    {
        return new List<FeeRecord>
        {
            new FeeRecord
            {
                StudentId = "125001",
                StudentName = "Rohan Kendre",
                ClassName = "Class XII",
                Stream = "Science",
                TotalFees = 14500,
                ConcessionAmount = 1000,
                PaidAmount = 9500,
                Transactions = new List<FeeTransaction>
                {
                    new FeeTransaction
                    {
                        TransactionId = "TXN-2026-0012",
                        ReceiptNo = "MBJC/REC/26/012",
                        Date = "2026-06-25",
                        Amount = 5000,
                        PaymentMode = "Cash",
                        InstallmentNo = 1,
                        Remarks = "Admission & 1st Term Tuition Fee",
                        CollectedBy = "Principal Office"
                    },
                    new FeeTransaction
                    {
                        TransactionId = "TXN-2026-0089",
                        ReceiptNo = "MBJC/REC/26/089",
                        Date = "2026-09-14",
                        Amount = 4500,
                        PaymentMode = "Bank Transfer",
                        InstallmentNo = 2,
                        Remarks = "Laboratory & Examination Fee",
                        CollectedBy = "Accounts Dept"
                    }
                }
            },
            new FeeRecord
            {
                StudentId = "125002",
                StudentName = "Pooja Deshmukh",
                ClassName = "Class XII",
                Stream = "Commerce",
                TotalFees = 11500,
                ConcessionAmount = 0,
                PaidAmount = 11500,
                Transactions = new List<FeeTransaction>
                {
                    new FeeTransaction
                    {
                        TransactionId = "TXN-2026-0021",
                        ReceiptNo = "MBJC/REC/26/021",
                        Date = "2026-06-28",
                        Amount = 11500,
                        PaymentMode = "Cash",
                        InstallmentNo = 1,
                        Remarks = "Full Year One-Time Fee Payment",
                        CollectedBy = "Principal Office"
                    }
                }
            },
            new FeeRecord
            {
                StudentId = "125003",
                StudentName = "Amit Jadhav",
                ClassName = "Class XI",
                Stream = "Science",
                TotalFees = 14000,
                ConcessionAmount = 0,
                PaidAmount = 7000,
                Transactions = new List<FeeTransaction>
                {
                    new FeeTransaction
                    {
                        TransactionId = "TXN-2026-0035",
                        ReceiptNo = "MBJC/REC/26/035",
                        Date = "2026-07-02",
                        Amount = 7000,
                        PaymentMode = "Cash",
                        InstallmentNo = 1,
                        Remarks = "First Term Fee Installment",
                        CollectedBy = "Principal Office"
                    }
                }
            },
            new FeeRecord
            {
                StudentId = "125005",
                StudentName = "Vaibhav Patil",
                ClassName = "Class XII",
                Stream = "Science",
                TotalFees = 14500,
                ConcessionAmount = 0,
                PaidAmount = 5000,
                Transactions = new List<FeeTransaction>
                {
                    new FeeTransaction
                    {
                        TransactionId = "TXN-2026-0042",
                        ReceiptNo = "MBJC/REC/26/042",
                        Date = "2026-07-05",
                        Amount = 5000,
                        PaymentMode = "Cash",
                        InstallmentNo = 1,
                        Remarks = "Initial Installment",
                        CollectedBy = "Principal Office"
                    }
                }
            }
        };
    }

    public static List<TimetableEntry> GetTimetableEntries()
    {
        var list = new List<TimetableEntry>();
        var days = new[] { "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" };
        var times = new[]
        {
            (1, "10:30 AM - 11:15 AM", "PHY101", "Physics", "Prof. R. K. Kendre", "Room 101"),
            (2, "11:15 AM - 12:00 PM", "CHE101", "Chemistry", "Prof. S. M. Deshmukh", "Room 101"),
            (3, "12:00 PM - 12:45 PM", "MTH101", "Mathematics", "Prof. R. K. Kendre", "Room 101"),
            (4, "01:15 PM - 02:00 PM", "BIO101", "Biology", "Prof. S. M. Deshmukh", "Bio Lab"),
            (5, "02:00 PM - 02:45 PM", "ENG101", "English", "Prof. V. N. Kulkarni", "Room 101"),
            (6, "02:45 PM - 03:30 PM", "MAR101", "Marathi", "Prof. V. N. Kulkarni", "Room 101")
        };

        foreach (var day in days)
        {
            foreach (var slot in times)
            {
                list.Add(new TimetableEntry
                {
                    DayOfWeek = day,
                    PeriodNumber = slot.Item1,
                    TimeSlot = slot.Item2,
                    ClassName = "Class XII",
                    Stream = "Science",
                    Division = "A",
                    SubjectCode = slot.Item3,
                    SubjectName = slot.Item4,
                    TeacherName = slot.Item5,
                    RoomNo = slot.Item6
                });
            }
        }
        return list;
    }

    public static List<Notice> GetNotices()
    {
        return new List<Notice>
        {
            new Notice
            {
                Id = "not-1",
                Title = "Maharashtra HSC Board Examination 2027 Eligibility Verification",
                Content = "All Class XII (HSC) students must submit verified photocopies of Class X marksheet, Aadhaar card, and two passport-sized color photographs to the Principal Office on or before December 15, 2026.",
                Category = "Examination",
                TargetAudience = "Class XII",
                PublishedDate = "2026-11-25",
                PostedBy = "Dr. S. B. Patil (Principal)",
                IsActive = true,
                IsUrgent = true
            },
            new Notice
            {
                Id = "not-2",
                Title = "Second Term Academic Schedule & Unit Test 2 Dates",
                Content = "The Second Unit Test for Class XI and Class XII will commence from December 8, 2026. Detailed timetable for Science, Commerce, and Arts streams is displayed on the college notice board.",
                Category = "General",
                TargetAudience = "All Students",
                PublishedDate = "2026-11-20",
                PostedBy = "Academic Committee",
                IsActive = true,
                IsUrgent = false
            },
            new Notice
            {
                Id = "not-3",
                Title = "Academic Fee Second Installment Due Notice",
                Content = "Parents and students are requested to clear pending second installment of junior college tuition and laboratory fees at the accounts counter before December 20, 2026.",
                Category = "Fees",
                TargetAudience = "All Students",
                PublishedDate = "2026-11-15",
                PostedBy = "Accounts Dept",
                IsActive = true,
                IsUrgent = false
            },
            new Notice
            {
                Id = "not-4",
                Title = "Mahatma Basweshwar Jayanti Celebration & Essay Competition",
                Content = "Our college will be organizing an inter-stream essay and elocution competition on the life and teachings of Mahatma Basweshwar. Interested students from Science, Commerce, and Arts may register with Prof. Kulkarni.",
                Category = "Important Circular",
                TargetAudience = "All Students",
                PublishedDate = "2026-11-10",
                PostedBy = "Cultural Committee",
                IsActive = true,
                IsUrgent = false
            }
        };
    }
}

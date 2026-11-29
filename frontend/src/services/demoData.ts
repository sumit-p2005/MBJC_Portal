import { User, Student, Teacher, Subject, AttendanceRecord, Examination, ResultRecord, FeeRecord, TimetableEntry, Notice, DashboardSummary } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    sixDigitId: '999999',
    name: 'Dr. S. B. Patil',
    email: 'principal@mbjc.edu.in',
    role: 'Admin',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-01'
  },
  {
    id: 'usr-teacher-1',
    sixDigitId: '225001',
    name: 'Prof. R. K. Kendre',
    email: 'prof.kendre@mbjc.edu.in',
    role: 'Teacher',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-01'
  },
  {
    id: 'usr-teacher-2',
    sixDigitId: '225002',
    name: 'Prof. S. M. Deshmukh',
    email: 'prof.deshmukh@mbjc.edu.in',
    role: 'Teacher',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-01'
  },
  {
    id: 'usr-student-1',
    sixDigitId: '125001',
    name: 'Rohan Kendre',
    email: 'rohan.kendre@student.mbjc.edu.in',
    role: 'Student',
    mustChangePassword: true, // Prompt requirement: First student login requires password change!
    isActive: true,
    createdAt: '2026-06-15'
  },
  {
    id: 'usr-student-2',
    sixDigitId: '125002',
    name: 'Pooja Deshmukh',
    email: 'pooja.d@student.mbjc.edu.in',
    role: 'Student',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-15'
  },
  {
    id: 'usr-student-3',
    sixDigitId: '125003',
    name: 'Amit Jadhav',
    email: 'amit.j@student.mbjc.edu.in',
    role: 'Student',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-15'
  },
  {
    id: 'usr-student-4',
    sixDigitId: '125004',
    name: 'Sneha Shinde',
    email: 'sneha.s@student.mbjc.edu.in',
    role: 'Student',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-15'
  },
  {
    id: 'usr-student-5',
    sixDigitId: '125005',
    name: 'Vaibhav Patil',
    email: 'vaibhav.p@student.mbjc.edu.in',
    role: 'Student',
    mustChangePassword: false,
    isActive: true,
    createdAt: '2026-06-15'
  }
];

export const INITIAL_PASSWORDS: Record<string, string> = {
  '999999': 'Admin@123',
  '225001': 'Teacher@123',
  '225002': 'Teacher@123',
  '125001': 'Student@123',
  '125002': 'Student@123',
  '125003': 'Student@123',
  '125004': 'Student@123',
  '125005': 'Student@123'
};

export const INITIAL_STUDENTS: Student[] = [
  {
    sixDigitId: '125001',
    fullName: 'Rohan Kendre',
    fatherName: 'Kishor Kendre',
    motherName: 'Sunita Kendre',
    dateOfBirth: '2008-04-12',
    gender: 'Male',
    mobile: '+91 98223 45678',
    address: 'At Post Devnandra, Taluka Pathri, Dist. Parbhani - 431506',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    rollNumber: '12101',
    academicYear: '2026-2027',
    isActive: true,
    admissionDate: '2025-06-20'
  },
  {
    sixDigitId: '125002',
    fullName: 'Pooja Deshmukh',
    fatherName: 'Rajesh Deshmukh',
    motherName: 'Mangal Deshmukh',
    dateOfBirth: '2008-09-24',
    gender: 'Female',
    mobile: '+91 94215 87654',
    address: 'Shivaji Nagar, Pathri, Dist. Parbhani - 431506',
    className: 'Class XII',
    stream: 'Commerce',
    division: 'A',
    rollNumber: '12201',
    academicYear: '2026-2027',
    isActive: true,
    admissionDate: '2025-06-22'
  },
  {
    sixDigitId: '125003',
    fullName: 'Amit Jadhav',
    fatherName: 'Bhagwan Jadhav',
    motherName: 'Laxmi Jadhav',
    dateOfBirth: '2009-02-18',
    gender: 'Male',
    mobile: '+91 98812 34567',
    address: 'Old Mondha, Pathri Road, Devnandra - 431506',
    className: 'Class XI',
    stream: 'Science',
    division: 'A',
    rollNumber: '11101',
    academicYear: '2026-2027',
    isActive: true,
    admissionDate: '2026-06-18'
  },
  {
    sixDigitId: '125004',
    fullName: 'Sneha Shinde',
    fatherName: 'Maroti Shinde',
    motherName: 'Kavita Shinde',
    dateOfBirth: '2009-07-05',
    gender: 'Female',
    mobile: '+91 97654 32109',
    address: 'Near Gram Panchayat, Devnandra - 431506',
    className: 'Class XI',
    stream: 'Arts',
    division: 'A',
    rollNumber: '11301',
    academicYear: '2026-2027',
    isActive: true,
    admissionDate: '2026-06-20'
  },
  {
    sixDigitId: '125005',
    fullName: 'Vaibhav Patil',
    fatherName: 'Sudhir Patil',
    motherName: 'Rekha Patil',
    dateOfBirth: '2008-11-30',
    gender: 'Male',
    mobile: '+91 98501 23456',
    address: 'Station Road, Sailu - Pathri Link Road - 431506',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    rollNumber: '12102',
    academicYear: '2026-2027',
    isActive: true,
    admissionDate: '2025-06-20'
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    sixDigitId: '225001',
    fullName: 'Prof. R. K. Kendre',
    qualification: 'M.Sc. (Physics), B.Ed.',
    designation: 'Senior Lecturer & HOD',
    mobile: '+91 94221 65432',
    email: 'prof.kendre@mbjc.edu.in',
    assignedClasses: ['Class XI Science', 'Class XII Science'],
    assignedSubjects: ['Physics (PHY101)', 'Mathematics (MTH101)'],
    isActive: true
  },
  {
    sixDigitId: '225002',
    fullName: 'Prof. S. M. Deshmukh',
    qualification: 'M.Sc. (Chemistry), M.Phil',
    designation: 'Lecturer',
    mobile: '+91 94234 56789',
    email: 'prof.deshmukh@mbjc.edu.in',
    assignedClasses: ['Class XI Science', 'Class XII Science'],
    assignedSubjects: ['Chemistry (CHE101)', 'Biology (BIO101)'],
    isActive: true
  },
  {
    sixDigitId: '225003',
    fullName: 'Prof. V. N. Kulkarni',
    qualification: 'M.Com., M.A. (Economics), B.Ed.',
    designation: 'Senior Lecturer',
    mobile: '+91 98230 11223',
    email: 'prof.kulkarni@mbjc.edu.in',
    assignedClasses: ['Class XI Commerce', 'Class XII Commerce'],
    assignedSubjects: ['Book Keeping & Accountancy (BKA101)', 'Economics (ECO101)'],
    isActive: true
  }
];

export const INITIAL_SUBJECTS: Subject[] = [
  { code: 'PHY101', name: 'Physics', className: 'Class XII', stream: 'Science', teacherId: '225001', teacherName: 'Prof. R. K. Kendre', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'CHE101', name: 'Chemistry', className: 'Class XII', stream: 'Science', teacherId: '225002', teacherName: 'Prof. S. M. Deshmukh', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'MTH101', name: 'Mathematics & Statistics', className: 'Class XII', stream: 'Science', teacherId: '225001', teacherName: 'Prof. R. K. Kendre', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'BIO101', name: 'Biology', className: 'Class XII', stream: 'Science', teacherId: '225002', teacherName: 'Prof. S. M. Deshmukh', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'ENG101', name: 'English', className: 'Class XII', stream: 'Science', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'MAR101', name: 'Marathi', className: 'Class XII', stream: 'Science', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },

  { code: 'BKA101', name: 'Book Keeping & Accountancy', className: 'Class XII', stream: 'Commerce', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'ECO101', name: 'Economics', className: 'Class XII', stream: 'Commerce', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'OCM101', name: 'Organization of Commerce', className: 'Class XII', stream: 'Commerce', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },

  { code: 'HIS101', name: 'History', className: 'Class XI', stream: 'Arts', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' },
  { code: 'POL101', name: 'Political Science', className: 'Class XI', stream: 'Arts', teacherId: '225003', teacherName: 'Prof. V. N. Kulkarni', maxMarks: 100, subjectType: 'Compulsory' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    date: '2026-11-28',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    subjectCode: 'PHY101',
    subjectName: 'Physics',
    teacherId: '225001',
    teacherName: 'Prof. R. K. Kendre',
    entries: [
      { studentId: '125001', studentName: 'Rohan Kendre', rollNumber: '12101', status: 'Present', remarks: 'Good active response' },
      { studentId: '125005', studentName: 'Vaibhav Patil', rollNumber: '12102', status: 'Present' }
    ],
    submittedAt: '2026-11-28T11:20:00Z'
  },
  {
    id: 'att-2',
    date: '2026-11-27',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    subjectCode: 'CHE101',
    subjectName: 'Chemistry',
    teacherId: '225002',
    teacherName: 'Prof. S. M. Deshmukh',
    entries: [
      { studentId: '125001', studentName: 'Rohan Kendre', rollNumber: '12101', status: 'Present', remarks: 'Organic lab completed' },
      { studentId: '125005', studentName: 'Vaibhav Patil', rollNumber: '12102', status: 'Late', remarks: 'Bus delay' }
    ],
    submittedAt: '2026-11-27T12:05:00Z'
  },
  {
    id: 'att-3',
    date: '2026-11-26',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    subjectCode: 'MTH101',
    subjectName: 'Mathematics & Statistics',
    teacherId: '225001',
    teacherName: 'Prof. R. K. Kendre',
    entries: [
      { studentId: '125001', studentName: 'Rohan Kendre', rollNumber: '12101', status: 'Present' },
      { studentId: '125005', studentName: 'Vaibhav Patil', rollNumber: '12102', status: 'Absent', remarks: 'Medical leave' }
    ],
    submittedAt: '2026-11-26T12:50:00Z'
  }
];

export const INITIAL_EXAMS: Examination[] = [
  {
    id: 'exam-1',
    name: 'First Unit Test (2026)',
    examType: 'Unit Test',
    className: 'Class XII',
    academicYear: '2026-2027',
    startDate: '2026-08-10',
    endDate: '2026-08-16',
    isPublished: true
  },
  {
    id: 'exam-2',
    name: 'Terminal Examination (Mid-Term)',
    examType: 'Terminal Examination',
    className: 'Class XII',
    academicYear: '2026-2027',
    startDate: '2026-10-15',
    endDate: '2026-10-24',
    isPublished: true
  },
  {
    id: 'exam-3',
    name: 'Second Unit Test (HSC Prep)',
    examType: 'Unit Test',
    className: 'Class XII',
    academicYear: '2026-2027',
    startDate: '2026-12-08',
    endDate: '2026-12-14',
    isPublished: false
  }
];

export const INITIAL_RESULTS: ResultRecord[] = [
  // Rohan Kendre - Terminal Exam
  { id: 'res-1', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'PHY101', subjectName: 'Physics', marksObtained: 82, maxMarks: 100, grade: 'A+', isPublished: true, enteredBy: 'Prof. R. K. Kendre' },
  { id: 'res-2', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'CHE101', subjectName: 'Chemistry', marksObtained: 85, maxMarks: 100, grade: 'A+', isPublished: true, enteredBy: 'Prof. S. M. Deshmukh' },
  { id: 'res-3', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'MTH101', subjectName: 'Mathematics & Statistics', marksObtained: 91, maxMarks: 100, grade: 'O', isPublished: true, enteredBy: 'Prof. R. K. Kendre' },
  { id: 'res-4', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'BIO101', subjectName: 'Biology', marksObtained: 79, maxMarks: 100, grade: 'A', isPublished: true, enteredBy: 'Prof. S. M. Deshmukh' },
  { id: 'res-5', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'ENG101', subjectName: 'English', marksObtained: 80, maxMarks: 100, grade: 'A', isPublished: true, enteredBy: 'Prof. V. N. Kulkarni' },
  { id: 'res-6', examId: 'exam-2', examName: 'Terminal Examination (Mid-Term)', studentId: '125001', subjectCode: 'MAR101', subjectName: 'Marathi', marksObtained: 88, maxMarks: 100, grade: 'A+', isPublished: true, enteredBy: 'Prof. V. N. Kulkarni' },

  // Rohan Kendre - Unit Test 1
  { id: 'res-7', examId: 'exam-1', examName: 'First Unit Test (2026)', studentId: '125001', subjectCode: 'PHY101', subjectName: 'Physics', marksObtained: 23, maxMarks: 25, grade: 'A+', isPublished: true, enteredBy: 'Prof. R. K. Kendre' },
  { id: 'res-8', examId: 'exam-1', examName: 'First Unit Test (2026)', studentId: '125001', subjectCode: 'CHE101', subjectName: 'Chemistry', marksObtained: 22, maxMarks: 25, grade: 'A', isPublished: true, enteredBy: 'Prof. S. M. Deshmukh' },
  { id: 'res-9', examId: 'exam-1', examName: 'First Unit Test (2026)', studentId: '125001', subjectCode: 'MTH101', subjectName: 'Mathematics & Statistics', marksObtained: 24, maxMarks: 25, grade: 'A+', isPublished: true, enteredBy: 'Prof. R. K. Kendre' }
];

export const INITIAL_FEES: FeeRecord[] = [
  {
    studentId: '125001',
    studentName: 'Rohan Kendre',
    className: 'Class XII',
    stream: 'Science',
    totalFees: 14500,
    concessionAmount: 1000,
    paidAmount: 9500,
    remainingFees: 4000,
    status: 'Partial',
    transactions: [
      {
        transactionId: 'TXN-2026-0012',
        receiptNo: 'MBJC/REC/26/012',
        date: '2026-06-25',
        amount: 5000,
        paymentMode: 'Cash',
        installmentNo: 1,
        remarks: 'Admission & 1st Term Tuition Fee',
        collectedBy: 'Principal Office'
      },
      {
        transactionId: 'TXN-2026-0089',
        receiptNo: 'MBJC/REC/26/089',
        date: '2026-09-14',
        amount: 4500,
        paymentMode: 'Bank Transfer',
        installmentNo: 2,
        remarks: 'Laboratory & Examination Fee',
        collectedBy: 'Accounts Dept'
      }
    ]
  },
  {
    studentId: '125002',
    studentName: 'Pooja Deshmukh',
    className: 'Class XII',
    stream: 'Commerce',
    totalFees: 11500,
    concessionAmount: 0,
    paidAmount: 11500,
    remainingFees: 0,
    status: 'Paid',
    transactions: [
      {
        transactionId: 'TXN-2026-0021',
        receiptNo: 'MBJC/REC/26/021',
        date: '2026-06-28',
        amount: 11500,
        paymentMode: 'Cash',
        installmentNo: 1,
        remarks: 'Full Year One-Time Fee Payment',
        collectedBy: 'Principal Office'
      }
    ]
  },
  {
    studentId: '125003',
    studentName: 'Amit Jadhav',
    className: 'Class XI',
    stream: 'Science',
    totalFees: 14000,
    concessionAmount: 0,
    paidAmount: 7000,
    remainingFees: 7000,
    status: 'Partial',
    transactions: [
      {
        transactionId: 'TXN-2026-0035',
        receiptNo: 'MBJC/REC/26/035',
        date: '2026-07-02',
        amount: 7000,
        paymentMode: 'Cash',
        installmentNo: 1,
        remarks: 'First Term Fee Installment',
        collectedBy: 'Principal Office'
      }
    ]
  },
  {
    studentId: '125005',
    studentName: 'Vaibhav Patil',
    className: 'Class XII',
    stream: 'Science',
    totalFees: 14500,
    concessionAmount: 0,
    paidAmount: 5000,
    remainingFees: 9500,
    status: 'Partial',
    transactions: [
      {
        transactionId: 'TXN-2026-0042',
        receiptNo: 'MBJC/REC/26/042',
        date: '2026-07-05',
        amount: 5000,
        paymentMode: 'Cash',
        installmentNo: 1,
        remarks: 'Initial Installment',
        collectedBy: 'Principal Office'
      }
    ]
  }
];

export const INITIAL_TIMETABLES: TimetableEntry[] = [
  // Monday
  { id: 'tt-1', dayOfWeek: 'Monday', periodNumber: 1, timeSlot: '10:30 AM - 11:15 AM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'PHY101', subjectName: 'Physics', teacherName: 'Prof. R. K. Kendre', roomNo: 'Room 101' },
  { id: 'tt-2', dayOfWeek: 'Monday', periodNumber: 2, timeSlot: '11:15 AM - 12:00 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'CHE101', subjectName: 'Chemistry', teacherName: 'Prof. S. M. Deshmukh', roomNo: 'Room 101' },
  { id: 'tt-3', dayOfWeek: 'Monday', periodNumber: 3, timeSlot: '12:00 PM - 12:45 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'MTH101', subjectName: 'Mathematics', teacherName: 'Prof. R. K. Kendre', roomNo: 'Room 101' },
  { id: 'tt-4', dayOfWeek: 'Monday', periodNumber: 4, timeSlot: '01:15 PM - 02:00 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'BIO101', subjectName: 'Biology', teacherName: 'Prof. S. M. Deshmukh', roomNo: 'Bio Lab' },
  { id: 'tt-5', dayOfWeek: 'Monday', periodNumber: 5, timeSlot: '02:00 PM - 02:45 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'ENG101', subjectName: 'English', teacherName: 'Prof. V. N. Kulkarni', roomNo: 'Room 101' },
  { id: 'tt-6', dayOfWeek: 'Monday', periodNumber: 6, timeSlot: '02:45 PM - 03:30 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'MAR101', subjectName: 'Marathi', teacherName: 'Prof. V. N. Kulkarni', roomNo: 'Room 101' },

  // Tuesday
  { id: 'tt-7', dayOfWeek: 'Tuesday', periodNumber: 1, timeSlot: '10:30 AM - 11:15 AM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'MTH101', subjectName: 'Mathematics', teacherName: 'Prof. R. K. Kendre', roomNo: 'Room 101' },
  { id: 'tt-8', dayOfWeek: 'Tuesday', periodNumber: 2, timeSlot: '11:15 AM - 12:00 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'PHY101', subjectName: 'Physics', teacherName: 'Prof. R. K. Kendre', roomNo: 'Physics Lab' },
  { id: 'tt-9', dayOfWeek: 'Tuesday', periodNumber: 3, timeSlot: '12:00 PM - 12:45 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'CHE101', subjectName: 'Chemistry', teacherName: 'Prof. S. M. Deshmukh', roomNo: 'Chem Lab' },
  { id: 'tt-10', dayOfWeek: 'Tuesday', periodNumber: 4, timeSlot: '01:15 PM - 02:00 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'BIO101', subjectName: 'Biology', teacherName: 'Prof. S. M. Deshmukh', roomNo: 'Room 101' },
  { id: 'tt-11', dayOfWeek: 'Tuesday', periodNumber: 5, timeSlot: '02:00 PM - 02:45 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'ENG101', subjectName: 'English', teacherName: 'Prof. V. N. Kulkarni', roomNo: 'Room 101' },
  { id: 'tt-12', dayOfWeek: 'Tuesday', periodNumber: 6, timeSlot: '02:45 PM - 03:30 PM', className: 'Class XII', stream: 'Science', division: 'A', subjectCode: 'MAR101', subjectName: 'Marathi', teacherName: 'Prof. V. N. Kulkarni', roomNo: 'Room 101' }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'not-1',
    title: 'Maharashtra HSC Board Examination 2027 Eligibility Verification',
    content: 'All Class XII (HSC) students must submit verified photocopies of Class X marksheet, Aadhaar card, and two passport-sized color photographs to the Principal Office on or before December 15, 2026.',
    category: 'Examination',
    targetAudience: 'Class XII',
    publishedDate: '2026-11-25',
    postedBy: 'Dr. S. B. Patil (Principal)',
    isActive: true,
    isUrgent: true
  },
  {
    id: 'not-2',
    title: 'Second Term Academic Schedule & Unit Test 2 Dates',
    content: 'The Second Unit Test for Class XI and Class XII will commence from December 8, 2026. Detailed timetable for Science, Commerce, and Arts streams is displayed on the college notice board.',
    category: 'General',
    targetAudience: 'All Students',
    publishedDate: '2026-11-20',
    postedBy: 'Academic Committee',
    isActive: true,
    isUrgent: false
  },
  {
    id: 'not-3',
    title: 'Academic Fee Second Installment Due Notice',
    content: 'Parents and students are requested to clear pending second installment of junior college tuition and laboratory fees at the accounts counter before December 20, 2026.',
    category: 'Fees',
    targetAudience: 'All Students',
    publishedDate: '2026-11-15',
    postedBy: 'Accounts Dept',
    isActive: true,
    isUrgent: false
  },
  {
    id: 'not-4',
    title: 'Mahatma Basweshwar Jayanti Celebration & Essay Competition',
    content: 'Our college will be organizing an inter-stream essay and elocution competition on the life and teachings of Mahatma Basweshwar. Interested students from Science, Commerce, and Arts may register with Prof. Kulkarni.',
    category: 'Important Circular',
    targetAudience: 'All Students',
    publishedDate: '2026-11-10',
    postedBy: 'Cultural Committee',
    isActive: true,
    isUrgent: false
  }
];

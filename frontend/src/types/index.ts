export type Role = 'Student' | 'Teacher' | 'Admin';

export interface User {
  id: string;
  sixDigitId: string;
  name: string;
  email: string;
  role: Role;
  mustChangePassword: boolean;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Student {
  sixDigitId: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  address: string;
  className: string; // "Class XI" | "Class XII"
  stream: string;    // "Science" | "Commerce" | "Arts"
  division: string;  // "A" | "B" | "C"
  rollNumber: string;
  academicYear: string;
  profileImage?: string;
  isActive: boolean;
  admissionDate: string;
}

export interface Teacher {
  sixDigitId: string;
  fullName: string;
  qualification: string;
  designation: string;
  mobile: string;
  email: string;
  assignedClasses: string[];
  assignedSubjects: string[];
  isActive: boolean;
}

export interface Subject {
  code: string;
  name: string;
  className: string;
  stream: string;
  teacherId: string;
  teacherName: string;
  maxMarks: number;
  subjectType: string;
}

export interface StudentAttendanceEntry {
  studentId: string;
  studentName: string;
  rollNumber: string;
  status: 'Present' | 'Absent' | 'Late';
  remarks?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  className: string;
  stream: string;
  division: string;
  subjectCode: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  entries: StudentAttendanceEntry[];
  submittedAt: string;
  auditNote?: string;
}

export interface Examination {
  id: string;
  name: string;
  examType: string;
  className: string;
  academicYear: string;
  startDate: string;
  endDate: string;
  isPublished: boolean;
}

export interface ResultRecord {
  id: string;
  examId: string;
  examName: string;
  studentId: string;
  subjectCode: string;
  subjectName: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  isPublished: boolean;
  enteredBy: string;
}

export interface FeeTransaction {
  transactionId: string;
  receiptNo: string;
  date: string;
  amount: number;
  paymentMode: string;
  installmentNo: number;
  remarks: string;
  collectedBy: string;
}

export interface FeeRecord {
  studentId: string;
  studentName: string;
  className: string;
  stream: string;
  totalFees: number;
  concessionAmount: number;
  paidAmount: number;
  remainingFees: number;
  status: 'Paid' | 'Partial' | 'Pending';
  transactions: FeeTransaction[];
}

export interface TimetableEntry {
  id: string;
  dayOfWeek: string;
  periodNumber: number;
  timeSlot: string;
  className: string;
  stream: string;
  division: string;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  roomNo: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Examination' | 'Holiday' | 'Fees' | 'Important Circular';
  targetAudience: 'All Students' | 'Class XI' | 'Class XII' | 'Teachers';
  attachmentUrl?: string;
  publishedDate: string;
  postedBy: string;
  isActive: boolean;
  isUrgent?: boolean;
}

export interface DashboardSummary {
  totalStudents: number;
  totalTeachers: number;
  classXIStudents: number;
  classXIIStudents: number;
  todayAttendancePercentage: number;
  totalCollectedFees: number;
  totalPendingFees: number;
  recentNotices: Notice[];
}

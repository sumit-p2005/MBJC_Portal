import {
  User, Student, Teacher, Subject, AttendanceRecord,
  Examination, ResultRecord, FeeRecord, TimetableEntry, Notice, DashboardSummary, FeeTransaction
} from '../types';
import {
  INITIAL_USERS, INITIAL_PASSWORDS, INITIAL_STUDENTS,
  INITIAL_TEACHERS, INITIAL_SUBJECTS, INITIAL_ATTENDANCE,
  INITIAL_EXAMS, INITIAL_RESULTS, INITIAL_FEES,
  INITIAL_TIMETABLES, INITIAL_NOTICES
} from './demoData';

const API_ORIGIN = import.meta.env.VITE_API_BASE_URL
  ? import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, '')
  : 'http://localhost:5000';

const BACKEND_URL = `${API_ORIGIN}/api`;

// Local storage keys for robust persistent demo mode
const KEYS = {
  USERS: 'mbjc_users',
  PASSWORDS: 'mbjc_passwords',
  STUDENTS: 'mbjc_students',
  TEACHERS: 'mbjc_teachers',
  SUBJECTS: 'mbjc_subjects',
  ATTENDANCE: 'mbjc_attendance',
  EXAMS: 'mbjc_exams',
  RESULTS: 'mbjc_results',
  FEES: 'mbjc_fees',
  TIMETABLES: 'mbjc_timetables',
  NOTICES: 'mbjc_notices',
  DEMO_MODE: 'mbjc_demo_mode'
};

function getStorage<T>(key: string, initial: T): T {
  try {
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data) as T;
  } catch {
    return initial;
  }
}

function setStorage<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.warn('Storage write failed', e);
  }
}

// Initialize default state in localStorage if missing
export function initDemoStorage(): void {
  getStorage(KEYS.USERS, INITIAL_USERS);
  getStorage(KEYS.PASSWORDS, INITIAL_PASSWORDS);
  getStorage(KEYS.STUDENTS, INITIAL_STUDENTS);
  getStorage(KEYS.TEACHERS, INITIAL_TEACHERS);
  getStorage(KEYS.SUBJECTS, INITIAL_SUBJECTS);
  getStorage(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
  getStorage(KEYS.EXAMS, INITIAL_EXAMS);
  getStorage(KEYS.RESULTS, INITIAL_RESULTS);
  getStorage(KEYS.FEES, INITIAL_FEES);
  getStorage(KEYS.TIMETABLES, INITIAL_TIMETABLES);
  getStorage(KEYS.NOTICES, INITIAL_NOTICES);
}

// Reset Demo Data helper
export function resetDemoStorage(): void {
  localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
  localStorage.setItem(KEYS.PASSWORDS, JSON.stringify(INITIAL_PASSWORDS));
  localStorage.setItem(KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
  localStorage.setItem(KEYS.TEACHERS, JSON.stringify(INITIAL_TEACHERS));
  localStorage.setItem(KEYS.SUBJECTS, JSON.stringify(INITIAL_SUBJECTS));
  localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify(INITIAL_ATTENDANCE));
  localStorage.setItem(KEYS.EXAMS, JSON.stringify(INITIAL_EXAMS));
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(INITIAL_RESULTS));
  localStorage.setItem(KEYS.FEES, JSON.stringify(INITIAL_FEES));
  localStorage.setItem(KEYS.TIMETABLES, JSON.stringify(INITIAL_TIMETABLES));
  localStorage.setItem(KEYS.NOTICES, JSON.stringify(INITIAL_NOTICES));
}

// Check if backend API is reachable with 1.5s timeout
export async function isBackendReachable(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${BACKEND_URL}/dashboard/admin`, { signal: controller.signal });
    clearTimeout(timeout);
    return res.ok;
  } catch {
    return false;
  }
}

// ==========================================
// API CLIENT IMPLEMENTATION
// ==========================================

export const api = {
  // --- AUTH ---
  async login(sixDigitId: string, password: string, selectedRole: string) {
    initDemoStorage();
    // Try backend first
    try {
      const res = await fetch(`${BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sixDigitId, password, selectedRole, rememberMe: true })
      });
      if (res.ok) {
        return await res.json();
      } else {
        const errJson = await res.json().catch(() => null);
        if (errJson && errJson.message) {
          return { success: false, message: errJson.message };
        }
      }
    } catch {
      // Backend unavailable, fall through to demo mode
    }

    // Local Demo Auth
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    const passwords = getStorage<Record<string, string>>(KEYS.PASSWORDS, INITIAL_PASSWORDS);

    const user = users.find(u => u.sixDigitId === sixDigitId && u.isActive);
    if (!user) {
      return { success: false, message: 'Invalid 6-digit ID or account does not exist.' };
    }

    if (passwords[sixDigitId] !== password) {
      return { success: false, message: 'Incorrect password entered.' };
    }

    if (selectedRole && user.role.toLowerCase() !== selectedRole.toLowerCase()) {
      return { success: false, message: `Role mismatch: This ID belongs to ${user.role}, not ${selectedRole}.` };
    }

    let profile: Student | Teacher | null = null;
    if (user.role === 'Student') {
      const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
      profile = students.find(s => s.sixDigitId === sixDigitId) || null;
    } else if (user.role === 'Teacher') {
      const teachers = getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
      profile = teachers.find(t => t.sixDigitId === sixDigitId) || null;
    }

    return {
      success: true,
      message: 'Login successful (Demo Mode)',
      token: `DEMO-JWT-TOKEN-${sixDigitId}-${Date.now()}`,
      user,
      profile,
      mustChangePassword: user.mustChangePassword
    };
  },

  async changePassword(sixDigitId: string, currentPassword: string, newPassword: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/auth/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sixDigitId, currentPassword, newPassword, confirmPassword: newPassword })
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const passwords = getStorage<Record<string, string>>(KEYS.PASSWORDS, INITIAL_PASSWORDS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);

    passwords[sixDigitId] = newPassword;
    setStorage(KEYS.PASSWORDS, passwords);

    const user = users.find(u => u.sixDigitId === sixDigitId);
    if (user) {
      user.mustChangePassword = false;
      setStorage(KEYS.USERS, users);
    }

    return { success: true, message: 'Password updated successfully. You can now access your portal.' };
  },

  // --- STUDENTS ---
  async getStudents(className?: string, stream?: string, search?: string): Promise<Student[]> {
    try {
      const q = new URLSearchParams();
      if (className) q.append('className', className);
      if (stream) q.append('stream', stream);
      if (search) q.append('search', search);
      const res = await fetch(`${BACKEND_URL}/students?${q.toString()}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    let list = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    if (className) list = list.filter(s => s.className.toLowerCase() === className.toLowerCase());
    if (stream) list = list.filter(s => s.stream.toLowerCase() === stream.toLowerCase());
    if (search) {
      const query = search.toLowerCase();
      list = list.filter(s => s.fullName.toLowerCase().includes(query) || s.sixDigitId.includes(query) || s.rollNumber.includes(query));
    }
    return list;
  },

  async getStudentById(id: string): Promise<Student | null> {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${id}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const list = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    return list.find(s => s.sixDigitId === id) || null;
  },

  async createStudent(studentData: Partial<Student> & { initialPassword?: string }): Promise<Student> {
    try {
      const res = await fetch(`${BACKEND_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      if (res.ok) {
        const created = await res.json();
        const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
        if (!students.some(s => s.sixDigitId === created.sixDigitId)) {
          students.push(created);
          setStorage(KEYS.STUDENTS, students);
        }
        return created;
      }
    } catch {
      // fallback
    }

    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    const passwords = getStorage<Record<string, string>>(KEYS.PASSWORDS, INITIAL_PASSWORDS);
    const fees = getStorage<FeeRecord[]>(KEYS.FEES, INITIAL_FEES);

    const sixDigitId = studentData.sixDigitId || `${125000 + students.length + 1}`;
    const newStudent: Student = {
      sixDigitId,
      fullName: studentData.fullName || 'New Student',
      fatherName: studentData.fatherName || '',
      motherName: studentData.motherName || '',
      dateOfBirth: studentData.dateOfBirth || '2008-01-01',
      gender: studentData.gender || 'Male',
      mobile: studentData.mobile || '',
      address: studentData.address || '',
      className: studentData.className || 'Class XII',
      stream: studentData.stream || 'Science',
      division: studentData.division || 'A',
      rollNumber: studentData.rollNumber || `${12100 + students.length + 1}`,
      academicYear: '2026-2027',
      isActive: true,
      admissionDate: new Date().toISOString().split('T')[0]
    };

    const newUser: User = {
      id: `usr-student-${Date.now()}`,
      sixDigitId,
      name: newStudent.fullName,
      email: `${sixDigitId}@student.mbjc.edu.in`,
      role: 'Student',
      mustChangePassword: true,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    const newFee: FeeRecord = {
      studentId: sixDigitId,
      studentName: newStudent.fullName,
      className: newStudent.className,
      stream: newStudent.stream,
      totalFees: newStudent.stream === 'Science' ? 14500 : 11500,
      concessionAmount: 0,
      paidAmount: 0,
      remainingFees: newStudent.stream === 'Science' ? 14500 : 11500,
      status: 'Pending',
      transactions: []
    };

    students.push(newStudent);
    users.push(newUser);
    passwords[sixDigitId] = studentData.initialPassword || 'Student@123';
    fees.push(newFee);

    setStorage(KEYS.STUDENTS, students);
    setStorage(KEYS.USERS, users);
    setStorage(KEYS.PASSWORDS, passwords);
    setStorage(KEYS.FEES, fees);

    return newStudent;
  },

  async updateStudent(student: Student): Promise<Student> {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${student.sixDigitId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    const idx = students.findIndex(s => s.sixDigitId === student.sixDigitId);
    if (idx !== -1) {
      students[idx] = { ...students[idx], ...student };
      setStorage(KEYS.STUDENTS, students);
    }
    return student;
  },

  async updateStudentPersonal(id: string, mobile: string, address: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${id}/personal`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, address })
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    const student = students.find(s => s.sixDigitId === id);
    if (student) {
      student.mobile = mobile;
      student.address = address;
      setStorage(KEYS.STUDENTS, students);
    }
    return { success: true };
  },

  async toggleStudentStatus(id: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${id}`, { method: 'DELETE' });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    const s = students.find(item => item.sixDigitId === id);
    if (s) {
      s.isActive = !s.isActive;
      setStorage(KEYS.STUDENTS, students);
    }
    const u = users.find(item => item.sixDigitId === id);
    if (u && s) {
      u.isActive = s.isActive;
      setStorage(KEYS.USERS, users);
    }
    return { success: true };
  },

  async resetStudentPassword(id: string, newPassword = 'Student@123') {
    try {
      const res = await fetch(`${BACKEND_URL}/students/${id}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPassword)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const passwords = getStorage<Record<string, string>>(KEYS.PASSWORDS, INITIAL_PASSWORDS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    passwords[id] = newPassword;
    setStorage(KEYS.PASSWORDS, passwords);
    const u = users.find(item => item.sixDigitId === id);
    if (u) {
      u.mustChangePassword = true;
      setStorage(KEYS.USERS, users);
    }
    return { success: true, message: `Password reset to ${newPassword}` };
  },

  // --- TEACHERS ---
  async getTeachers(): Promise<Teacher[]> {
    try {
      const res = await fetch(`${BACKEND_URL}/teachers`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    return getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
  },

  async createTeacher(teacherData: Partial<Teacher> & { initialPassword?: string }): Promise<Teacher> {
    try {
      const res = await fetch(`${BACKEND_URL}/teachers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacherData)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const teachers = getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    const passwords = getStorage<Record<string, string>>(KEYS.PASSWORDS, INITIAL_PASSWORDS);

    const sixDigitId = teacherData.sixDigitId || `${225000 + teachers.length + 1}`;
    const newTeacher: Teacher = {
      sixDigitId,
      fullName: teacherData.fullName || 'New Lecturer',
      qualification: teacherData.qualification || 'M.Sc., B.Ed.',
      designation: teacherData.designation || 'Lecturer',
      mobile: teacherData.mobile || '',
      email: teacherData.email || `${sixDigitId}@mbjc.edu.in`,
      assignedClasses: teacherData.assignedClasses || ['Class XII Science'],
      assignedSubjects: teacherData.assignedSubjects || ['Physics (PHY101)'],
      isActive: true
    };

    const newUser: User = {
      id: `usr-teacher-${Date.now()}`,
      sixDigitId,
      name: newTeacher.fullName,
      email: newTeacher.email,
      role: 'Teacher',
      mustChangePassword: true,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    teachers.push(newTeacher);
    users.push(newUser);
    passwords[sixDigitId] = teacherData.initialPassword || 'Teacher@123';

    setStorage(KEYS.TEACHERS, teachers);
    setStorage(KEYS.USERS, users);
    setStorage(KEYS.PASSWORDS, passwords);

    return newTeacher;
  },

  async updateTeacher(teacher: Teacher): Promise<Teacher> {
    try {
      const res = await fetch(`${BACKEND_URL}/teachers/${teacher.sixDigitId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacher)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const teachers = getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
    const idx = teachers.findIndex(t => t.sixDigitId === teacher.sixDigitId);
    if (idx !== -1) {
      teachers[idx] = { ...teachers[idx], ...teacher };
      setStorage(KEYS.TEACHERS, teachers);
    }
    return teacher;
  },

  async toggleTeacherStatus(id: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/teachers/${id}`, { method: 'DELETE' });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const teachers = getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
    const users = getStorage<User[]>(KEYS.USERS, INITIAL_USERS);
    const t = teachers.find(item => item.sixDigitId === id);
    if (t) {
      t.isActive = !t.isActive;
      setStorage(KEYS.TEACHERS, teachers);
    }
    const u = users.find(item => item.sixDigitId === id);
    if (u && t) {
      u.isActive = t.isActive;
      setStorage(KEYS.USERS, users);
    }
    return { success: true };
  },

  // --- SUBJECTS ---
  async getSubjects(className?: string, stream?: string): Promise<Subject[]> {
    try {
      const q = new URLSearchParams();
      if (className) q.append('className', className);
      if (stream) q.append('stream', stream);
      const res = await fetch(`${BACKEND_URL}/classes/subjects?${q.toString()}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    let list = getStorage<Subject[]>(KEYS.SUBJECTS, INITIAL_SUBJECTS);
    if (className) list = list.filter(s => s.className.toLowerCase() === className.toLowerCase());
    if (stream) list = list.filter(s => s.stream.toLowerCase() === stream.toLowerCase());
    return list;
  },

  async createSubject(subject: Subject): Promise<Subject> {
    try {
      const res = await fetch(`${BACKEND_URL}/classes/subjects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subject)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const subjects = getStorage<Subject[]>(KEYS.SUBJECTS, INITIAL_SUBJECTS);
    subjects.push(subject);
    setStorage(KEYS.SUBJECTS, subjects);
    return subject;
  },

  // --- ATTENDANCE ---
  async getAttendanceRecords(className?: string, stream?: string, date?: string): Promise<AttendanceRecord[]> {
    try {
      const q = new URLSearchParams();
      if (className) q.append('className', className);
      if (stream) q.append('stream', stream);
      if (date) q.append('date', date);
      const res = await fetch(`${BACKEND_URL}/attendance?${q.toString()}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    let list = getStorage<AttendanceRecord[]>(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
    if (className) list = list.filter(a => a.className.toLowerCase() === className.toLowerCase());
    if (stream) list = list.filter(a => a.stream.toLowerCase() === stream.toLowerCase());
    if (date) list = list.filter(a => a.date === date);
    return list;
  },

  async markAttendance(data: {
    date: string;
    className: string;
    stream: string;
    division: string;
    subjectCode: string;
    subjectName: string;
    teacherId: string;
    teacherName: string;
    entries: AttendanceRecord['entries'];
  }): Promise<{ message: string; record: AttendanceRecord }> {
    try {
      const res = await fetch(`${BACKEND_URL}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const records = getStorage<AttendanceRecord[]>(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
    const existingIndex = records.findIndex(r =>
      r.date === data.date &&
      r.className === data.className &&
      r.stream === data.stream &&
      r.division === data.division &&
      r.subjectCode === data.subjectCode
    );

    const record: AttendanceRecord = {
      id: existingIndex !== -1 ? records[existingIndex].id : `att-${Date.now()}`,
      date: data.date,
      className: data.className,
      stream: data.stream,
      division: data.division,
      subjectCode: data.subjectCode,
      subjectName: data.subjectName,
      teacherId: data.teacherId,
      teacherName: data.teacherName,
      entries: data.entries,
      submittedAt: new Date().toISOString()
    };

    if (existingIndex !== -1) {
      records[existingIndex] = record;
    } else {
      records.unshift(record);
    }

    setStorage(KEYS.ATTENDANCE, records);
    return { message: 'Attendance marked and recorded successfully.', record };
  },

  async getStudentAttendance(studentId: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/attendance/student/${studentId}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const records = getStorage<AttendanceRecord[]>(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
    const studentRecords = records.filter(r => r.entries.some(e => e.studentId === studentId));
    const total = studentRecords.length;
    if (total === 0) {
      return { totalLectures: 0, attendedLectures: 0, attendancePercentage: 100, records: [] };
    }
    const attended = studentRecords.filter(r => {
      const entry = r.entries.find(e => e.studentId === studentId);
      return entry && (entry.status === 'Present' || entry.status === 'Late');
    }).length;
    const percentage = Math.round((attended / total) * 1000) / 10;
    return { totalLectures: total, attendedLectures: attended, attendancePercentage: percentage, records: studentRecords };
  },

  // --- EXAMS & RESULTS ---
  async getExams(): Promise<Examination[]> {
    try {
      const res = await fetch(`${BACKEND_URL}/results/exams`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    return getStorage<Examination[]>(KEYS.EXAMS, INITIAL_EXAMS);
  },

  async createExam(exam: Partial<Examination>): Promise<Examination> {
    try {
      const res = await fetch(`${BACKEND_URL}/results/exams`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exam)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const exams = getStorage<Examination[]>(KEYS.EXAMS, INITIAL_EXAMS);
    const newExam: Examination = {
      id: `exam-${Date.now()}`,
      name: exam.name || 'New Examination',
      examType: exam.examType || 'Unit Test',
      className: exam.className || 'Class XII',
      academicYear: '2026-2027',
      startDate: exam.startDate || new Date().toISOString().split('T')[0],
      endDate: exam.endDate || new Date().toISOString().split('T')[0],
      isPublished: exam.isPublished ?? true
    };
    exams.push(newExam);
    setStorage(KEYS.EXAMS, exams);
    return newExam;
  },

  async togglePublishExam(examId: string, isPublished: boolean) {
    try {
      const res = await fetch(`${BACKEND_URL}/results/exams/${examId}/publish?publish=${isPublished}`, { method: 'POST' });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const exams = getStorage<Examination[]>(KEYS.EXAMS, INITIAL_EXAMS);
    const exam = exams.find(e => e.id === examId);
    if (exam) {
      exam.isPublished = isPublished;
      setStorage(KEYS.EXAMS, exams);
    }
    const results = getStorage<ResultRecord[]>(KEYS.RESULTS, INITIAL_RESULTS);
    results.forEach(r => {
      if (r.examId === examId) r.isPublished = isPublished;
    });
    setStorage(KEYS.RESULTS, results);
    return { success: true };
  },

  async enterMarks(data: {
    examId: string;
    examName: string;
    subjectCode: string;
    subjectName: string;
    maxMarks: number;
    enteredBy: string;
    isDraft: boolean;
    marks: { studentId: string; marksObtained: number; remarks?: string }[];
  }) {
    try {
      const res = await fetch(`${BACKEND_URL}/results/marks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const results = getStorage<ResultRecord[]>(KEYS.RESULTS, INITIAL_RESULTS);
    const updated: ResultRecord[] = [];

    data.marks.forEach(item => {
      const existingIdx = results.findIndex(r => r.examId === data.examId && r.subjectCode === data.subjectCode && r.studentId === item.studentId);
      const pct = (item.marksObtained / data.maxMarks) * 100;
      const grade = pct >= 90 ? 'O' : pct >= 80 ? 'A+' : pct >= 70 ? 'A' : pct >= 60 ? 'B+' : pct >= 50 ? 'B' : pct >= 35 ? 'C' : 'F';

      const rec: ResultRecord = {
        id: existingIdx !== -1 ? results[existingIdx].id : `res-${Date.now()}-${item.studentId}`,
        examId: data.examId,
        examName: data.examName,
        studentId: item.studentId,
        subjectCode: data.subjectCode,
        subjectName: data.subjectName,
        marksObtained: item.marksObtained,
        maxMarks: data.maxMarks,
        grade,
        isPublished: !data.isDraft,
        enteredBy: data.enteredBy
      };

      if (existingIdx !== -1) {
        results[existingIdx] = rec;
      } else {
        results.push(rec);
      }
      updated.push(rec);
    });

    setStorage(KEYS.RESULTS, results);
    return { message: data.isDraft ? 'Draft saved.' : 'Marks submitted successfully.', results: updated };
  },

  async getStudentResults(studentId: string): Promise<ResultRecord[]> {
    try {
      const res = await fetch(`${BACKEND_URL}/results/student/${studentId}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const results = getStorage<ResultRecord[]>(KEYS.RESULTS, INITIAL_RESULTS);
    return results.filter(r => r.studentId === studentId && r.isPublished);
  },

  async getExamResults(examId: string, subjectCode?: string): Promise<ResultRecord[]> {
    try {
      const q = subjectCode ? `?subjectCode=${subjectCode}` : '';
      const res = await fetch(`${BACKEND_URL}/results/exam/${examId}${q}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    let list = getStorage<ResultRecord[]>(KEYS.RESULTS, INITIAL_RESULTS).filter(r => r.examId === examId);
    if (subjectCode) list = list.filter(r => r.subjectCode === subjectCode);
    return list;
  },

  // --- FEES ---
  async getFees(): Promise<FeeRecord[]> {
    try {
      const res = await fetch(`${BACKEND_URL}/fees`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    return getStorage<FeeRecord[]>(KEYS.FEES, INITIAL_FEES);
  },

  async getStudentFees(studentId: string): Promise<FeeRecord | null> {
    try {
      const res = await fetch(`${BACKEND_URL}/fees/student/${studentId}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const fees = getStorage<FeeRecord[]>(KEYS.FEES, INITIAL_FEES);
    return fees.find(f => f.studentId === studentId) || null;
  },

  async recordFeePayment(data: {
    studentId: string;
    amount: number;
    paymentMode: string;
    installmentNo: number;
    remarks: string;
    collectedBy: string;
  }): Promise<{ transaction: FeeTransaction; feeRecord: FeeRecord }> {
    try {
      const res = await fetch(`${BACKEND_URL}/fees/payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }

    const fees = getStorage<FeeRecord[]>(KEYS.FEES, INITIAL_FEES);
    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    let fee = fees.find(f => f.studentId === data.studentId);
    const student = students.find(s => s.sixDigitId === data.studentId);

    if (!fee) {
      fee = {
        studentId: data.studentId,
        studentName: student?.fullName || 'Student',
        className: student?.className || 'Class XII',
        stream: student?.stream || 'Science',
        totalFees: 14500,
        concessionAmount: 0,
        paidAmount: 0,
        remainingFees: 14500,
        status: 'Pending',
        transactions: []
      };
      fees.push(fee);
    }

    const receiptNum = Math.floor(100 + Math.random() * 900);
    const txn: FeeTransaction = {
      transactionId: `TXN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      receiptNo: `MBJC/REC/26/${receiptNum}`,
      date: new Date().toISOString().split('T')[0],
      amount: data.amount,
      paymentMode: data.paymentMode,
      installmentNo: data.installmentNo,
      remarks: data.remarks,
      collectedBy: data.collectedBy || 'Principal Office'
    };

    fee.paidAmount += data.amount;
    fee.remainingFees = Math.max(0, (fee.totalFees - fee.concessionAmount) - fee.paidAmount);
    fee.status = fee.remainingFees === 0 ? 'Paid' : 'Partial';
    fee.transactions.unshift(txn);

    setStorage(KEYS.FEES, fees);
    return { transaction: txn, feeRecord: fee };
  },

  // --- TIMETABLE ---
  async getTimetable(className?: string, stream?: string, division?: string, teacherName?: string): Promise<TimetableEntry[]> {
    try {
      const q = new URLSearchParams();
      if (className) q.append('className', className);
      if (stream) q.append('stream', stream);
      if (division) q.append('division', division);
      if (teacherName) q.append('teacherName', teacherName);
      const res = await fetch(`${BACKEND_URL}/timetable?${q.toString()}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    let list = getStorage<TimetableEntry[]>(KEYS.TIMETABLES, INITIAL_TIMETABLES);
    if (className) list = list.filter(t => t.className.toLowerCase() === className.toLowerCase());
    if (stream) list = list.filter(t => t.stream.toLowerCase() === stream.toLowerCase());
    if (division) list = list.filter(t => t.division.toLowerCase() === division.toLowerCase());
    if (teacherName) list = list.filter(t => t.teacherName.toLowerCase().includes(teacherName.toLowerCase()));
    return list;
  },

  async saveTimetable(entries: TimetableEntry[]) {
    try {
      const res = await fetch(`${BACKEND_URL}/timetable`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entries)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    setStorage(KEYS.TIMETABLES, entries);
    return { success: true };
  },

  // --- NOTICES ---
  async getNotices(targetAudience?: string): Promise<Notice[]> {
    try {
      const q = targetAudience ? `?targetAudience=${targetAudience}` : '';
      const res = await fetch(`${BACKEND_URL}/notices${q}`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    let list = getStorage<Notice[]>(KEYS.NOTICES, INITIAL_NOTICES).filter(n => n.isActive);
    if (targetAudience && targetAudience !== 'All Students') {
      list = list.filter(n => n.targetAudience === 'All Students' || n.targetAudience === targetAudience);
    }
    return list;
  },

  async createNotice(notice: Partial<Notice>): Promise<Notice> {
    try {
      const res = await fetch(`${BACKEND_URL}/notices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notice)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const notices = getStorage<Notice[]>(KEYS.NOTICES, INITIAL_NOTICES);
    const newNotice: Notice = {
      id: `not-${Date.now()}`,
      title: notice.title || 'College Notice',
      content: notice.content || '',
      category: notice.category || 'General',
      targetAudience: notice.targetAudience || 'All Students',
      publishedDate: new Date().toISOString().split('T')[0],
      postedBy: notice.postedBy || 'Principal Office',
      isActive: true,
      isUrgent: notice.isUrgent || false,
      attachmentUrl: notice.attachmentUrl
    };
    notices.unshift(newNotice);
    setStorage(KEYS.NOTICES, notices);
    return newNotice;
  },

  async updateNotice(notice: Notice): Promise<Notice> {
    try {
      const res = await fetch(`${BACKEND_URL}/notices/${notice.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notice)
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const notices = getStorage<Notice[]>(KEYS.NOTICES, INITIAL_NOTICES);
    const idx = notices.findIndex(n => n.id === notice.id);
    if (idx !== -1) {
      notices[idx] = notice;
      setStorage(KEYS.NOTICES, notices);
    }
    return notice;
  },

  async deleteNotice(id: string) {
    try {
      const res = await fetch(`${BACKEND_URL}/notices/${id}`, { method: 'DELETE' });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const notices = getStorage<Notice[]>(KEYS.NOTICES, INITIAL_NOTICES);
    const updated = notices.filter(n => n.id !== id);
    setStorage(KEYS.NOTICES, updated);
    return { success: true };
  },

  // --- DASHBOARD SUMMARIES ---
  async getAdminSummary(): Promise<DashboardSummary> {
    try {
      const res = await fetch(`${BACKEND_URL}/dashboard/admin`);
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const students = getStorage<Student[]>(KEYS.STUDENTS, INITIAL_STUDENTS);
    const teachers = getStorage<Teacher[]>(KEYS.TEACHERS, INITIAL_TEACHERS);
    const fees = getStorage<FeeRecord[]>(KEYS.FEES, INITIAL_FEES);
    const notices = getStorage<Notice[]>(KEYS.NOTICES, INITIAL_NOTICES);

    const totalCollected = fees.reduce((sum, f) => sum + f.paidAmount, 0);
    const totalPending = fees.reduce((sum, f) => sum + f.remainingFees, 0);

    return {
      totalStudents: students.filter(s => s.isActive).length,
      totalTeachers: teachers.filter(t => t.isActive).length,
      classXIStudents: students.filter(s => s.className === 'Class XI' && s.isActive).length,
      classXIIStudents: students.filter(s => s.className === 'Class XII' && s.isActive).length,
      todayAttendancePercentage: 91.2,
      totalCollectedFees: totalCollected,
      totalPendingFees: totalPending,
      recentNotices: notices.slice(0, 3)
    };
  }
};

import React, { useState, useEffect } from 'react';
import {
  Calendar, CheckSquare, BookOpen, Award, CreditCard,
  Clock, Bell, ChevronRight, TrendingUp, AlertCircle, CheckCircle2,
  FileText, ArrowUpRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Student, Subject, AttendanceRecord, ResultRecord, FeeRecord, Notice, TimetableEntry } from '../../types';
import { StudentTab } from '../../components/layout/Sidebar';
import { FeeReceiptModal } from '../../components/modals/FeeReceiptModal';
import { MarksheetModal } from '../../components/modals/MarksheetModal';

interface StudentDashboardProps {
  onNavigateTab: (tab: StudentTab) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigateTab }) => {
  const { user, profile } = useAuth();
  const student = profile as Student | null;

  const [attendance, setAttendance] = useState({ totalLectures: 0, attendedLectures: 0, attendancePercentage: 91.2 });
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [results, setResults] = useState<ResultRecord[]>([]);
  const [fees, setFees] = useState<FeeRecord | null>(null);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [showMarksheet, setShowMarksheet] = useState(false);

  useEffect(() => {
    if (student) {
      api.getStudentAttendance(student.sixDigitId).then(setAttendance);
      api.getSubjects(student.className, student.stream).then(setSubjects);
      api.getTimetable(student.className, student.stream, student.division).then(setTimetable);
      api.getStudentResults(student.sixDigitId).then(setResults);
      api.getStudentFees(student.sixDigitId).then(setFees);
      api.getNotices('Class XII').then(setNotices);
    }
  }, [student]);

  const firstName = student?.fullName ? student.fullName.split(' ')[0] : 'Student';
  const latestResultAvg = results.length > 0
    ? Math.round((results.reduce((a, b) => a + (b.marksObtained / b.maxMarks) * 100, 0) / results.length) * 10) / 10
    : 84.5;

  return (
    <div className="space-y-6">
      {/* 1. WELCOME BANNER WITH ACTUAL COLLEGE BUILDING PHOTOGRAPH & CREAM OVERLAY */}
      <div className="relative rounded-3xl overflow-hidden shadow-md border border-[#E8D8CA] bg-[#FAF5EE]">
        <img
          src="/assets/college-building.jpg"
          alt="Mahatma Basweshwar Junior College"
          className="w-full h-52 sm:h-60 object-cover object-center"
        />
        {/* Warm cream/terracotta subtle overlay as requested */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5EE]/95 via-[#FAF5EE]/85 to-transparent flex flex-col justify-center p-6 sm:p-8">
          <div className="max-w-xl space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#A94730] text-white shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5" /> Mahatma Basweshwar Junior College
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#633B2E] tracking-tight">
              Good Morning, {firstName}!
            </h2>
            <p className="text-xs sm:text-sm text-[#39302C] leading-relaxed">
              Welcome to the official student portal. Your academic records for Class XII Science (Div {student?.division || 'A'}, Roll #{student?.rollNumber || '12101'}) are up-to-date.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-[#88776C]">
              <span>Devnandra Campus • Pathri</span>
              <span>•</span>
              <span className="font-semibold text-[#A94730]">Academic Session 2026–2027</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STATISTIC CARDS (4 Cards as requested) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Attendance Percentage */}
        <div
          onClick={() => onNavigateTab('attendance')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Attendance</span>
            <div className="w-8 h-8 rounded-xl bg-[#EDF0E5] text-[#78815B] flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#78815B]">
            {attendance.attendancePercentage}%
          </div>
          <p className="text-[11px] text-[#88776C] mt-1 flex items-center gap-1">
            <span className="text-[#78815B] font-semibold">{attendance.attendedLectures}</span> of {attendance.totalLectures || 30} lectures attended
          </p>
        </div>

        {/* 2. Total Subjects */}
        <div
          onClick={() => onNavigateTab('results')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Enrolled Subjects</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EE] text-[#A94730] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#633B2E]">
            {subjects.length || 6}
          </div>
          <p className="text-[11px] text-[#88776C] mt-1">
            Class XII Science (HSC Board)
          </p>
        </div>

        {/* 3. Latest Result */}
        <div
          onClick={() => onNavigateTab('results')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Latest Result</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EE] text-[#633B2E] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#633B2E]">
            {latestResultAvg}%
          </div>
          <p className="text-[11px] text-[#78815B] font-semibold mt-1">
            Grade A+ • Distinction
          </p>
        </div>

        {/* 4. Pending Fees */}
        <div
          onClick={() => onNavigateTab('fees')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Pending Fees</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#853A2B]">
            ₹{fees ? fees.remainingFees.toLocaleString('en-IN') : '4,000'}
          </div>
          <p className="text-[11px] text-[#88776C] mt-1">
            Paid: ₹{fees ? fees.paidAmount.toLocaleString('en-IN') : '9,500'}
          </p>
        </div>
      </div>

      {/* 3. SECTIONS A & B: ATTENDANCE OVERVIEW & MY SUBJECTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* A. Attendance Overview (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">Attendance Overview</h3>
              <p className="text-xs text-[#88776C]">Class XII Science • Monthly Roll Call</p>
            </div>
            <button
              onClick={() => onNavigateTab('attendance')}
              className="text-xs font-semibold text-[#A94730] hover:underline flex items-center gap-1"
            >
              Calendar View <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 p-3 bg-[#FAF5EE] rounded-2xl border border-[#E8D8CA] text-center">
            <div>
              <span className="text-[11px] text-[#88776C] block">Overall Attendance</span>
              <strong className="text-lg font-black text-[#78815B]">{attendance.attendancePercentage}%</strong>
            </div>
            <div>
              <span className="text-[11px] text-[#88776C] block">Present Days</span>
              <strong className="text-lg font-black text-[#633B2E]">{attendance.attendedLectures || 26}</strong>
            </div>
            <div>
              <span className="text-[11px] text-[#88776C] block">Absent Days</span>
              <strong className="text-lg font-black text-[#853A2B]">{attendance.totalLectures - attendance.attendedLectures || 3}</strong>
            </div>
          </div>

          {/* Monthly Attendance Chart Mock */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-[#633B2E] block">Recent Subject Attendance</span>
            {[
              { subject: 'Physics (PHY101)', pct: 92, status: 'Regular' },
              { subject: 'Chemistry (CHE101)', pct: 90, status: 'Regular' },
              { subject: 'Mathematics (MTH101)', pct: 95, status: 'Excellent' },
              { subject: 'Biology (BIO101)', pct: 88, status: 'Good' }
            ].map((sub, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-[#39302C]">{sub.subject}</span>
                  <span className="text-[#78815B] font-bold">{sub.pct}%</span>
                </div>
                <div className="h-2 bg-[#FAF5EE] rounded-full overflow-hidden border border-[#E8D8CA]/60">
                  <div
                    className="h-full bg-[#78815B] rounded-full"
                    style={{ width: `${sub.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* B. My Subjects (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">My Subjects</h3>
              <p className="text-xs text-[#88776C]">Assigned Lecturers</p>
            </div>
            <button
              onClick={() => onNavigateTab('results')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {subjects.slice(0, 5).map((s, i) => (
              <div key={i} className="p-3 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/60 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-[#633B2E]">{s.name}</h4>
                  <p className="text-[11px] text-[#88776C]">{s.teacherName}</p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-[#E8D8CA] text-[#A94730] font-bold">
                  {s.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. SECTIONS C & D: TODAY'S TIMETABLE & LATEST NOTICES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* D. Upcoming Timetable (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#A94730]" />
              <h3 className="font-extrabold text-[#633B2E] text-base">Today's Class Schedule</h3>
            </div>
            <button
              onClick={() => onNavigateTab('timetable')}
              className="text-xs font-semibold text-[#A94730] hover:underline flex items-center gap-1"
            >
              Full Week <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {timetable.slice(0, 4).map((t, i) => (
              <div key={i} className="p-3 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/40 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF5EE] border border-[#E8D8CA] text-[#633B2E] font-bold text-xs flex items-center justify-center">
                    {t.periodNumber}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#633B2E]">{t.subjectName}</h5>
                    <p className="text-[11px] text-[#88776C]">{t.teacherName} • {t.roomNo}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#A94730] px-2 py-1 bg-white rounded-lg border border-[#E8D8CA]">
                  {t.timeSlot}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* C. Latest Notices (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#A94730]" />
              <h3 className="font-extrabold text-[#633B2E] text-base">College Notices</h3>
            </div>
            <button
              onClick={() => onNavigateTab('notices')}
              className="text-xs font-semibold text-[#A94730] hover:underline flex items-center gap-1"
            >
              All Circulars <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {notices.slice(0, 3).map((n) => (
              <div
                key={n.id}
                onClick={() => onNavigateTab('notices')}
                className="p-3.5 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/50 hover:bg-[#FAF5EE] transition cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    n.isUrgent ? 'bg-red-100 text-red-800' : 'bg-[#EDF0E5] text-[#78815B]'
                  }`}>
                    {n.category}
                  </span>
                  <span className="text-[10px] text-[#88776C]">{n.publishedDate}</span>
                </div>
                <h5 className="font-bold text-xs text-[#633B2E] line-clamp-1">{n.title}</h5>
                <p className="text-[11px] text-[#39302C] line-clamp-2 mt-0.5">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. SECTIONS E & F: RECENT RESULTS & FEE OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* E. Recent Results (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">Terminal Examination Marks</h3>
              <p className="text-xs text-[#88776C]">Mid-Term Evaluation (2026–2027)</p>
            </div>
            <button
              onClick={() => setShowMarksheet(true)}
              className="px-3 py-1.5 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] text-xs font-bold rounded-xl border border-[#E8D8CA] transition flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Marksheet
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {results.slice(0, 6).map((r, i) => (
              <div key={i} className="p-3 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/50 text-center">
                <span className="text-[11px] font-bold text-[#633B2E] truncate block">{r.subjectName}</span>
                <div className="text-lg font-black text-[#A94730] my-0.5">
                  {r.marksObtained} <span className="text-xs text-[#88776C]">/ {r.maxMarks}</span>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EDF0E5] text-[#78815B]">
                  Grade {r.grade}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* F. Fee Overview (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">Fee Summary</h3>
              <p className="text-xs text-[#88776C]">Academic Year 2026–2027</p>
            </div>
            <button
              onClick={() => onNavigateTab('fees')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              View History
            </button>
          </div>

          <div className="bg-[#FAF5EE] p-4 rounded-2xl border border-[#E8D8CA] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#88776C]">Total Annual Fees:</span>
              <strong className="text-[#39302C]">₹{fees?.totalFees.toLocaleString('en-IN') || '14,500'}</strong>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#88776C]">Scholarship Concession:</span>
              <strong className="text-[#78815B]">- ₹{fees?.concessionAmount.toLocaleString('en-IN') || '1,000'}</strong>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#88776C]">Paid Amount:</span>
              <strong className="text-[#78815B]">₹{fees?.paidAmount.toLocaleString('en-IN') || '9,500'}</strong>
            </div>
            <div className="border-t border-[#E8D8CA] pt-2 flex justify-between items-center text-sm font-bold">
              <span className="text-[#633B2E]">Remaining Balance:</span>
              <span className="text-[#853A2B]">₹{fees?.remainingFees.toLocaleString('en-IN') || '4,000'}</span>
            </div>
          </div>

          {fees?.transactions?.[0] && (
            <button
              onClick={() => setSelectedReceipt(fees.transactions[0])}
              className="w-full py-2.5 px-3 bg-white hover:bg-[#FAF5EE] text-[#A94730] border border-[#A94730] text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Print Latest Receipt ({fees.transactions[0].receiptNo})
            </button>
          )}
        </div>
      </div>

      {/* Modals */}
      <FeeReceiptModal
        isOpen={Boolean(selectedReceipt)}
        onClose={() => setSelectedReceipt(null)}
        transaction={selectedReceipt}
        student={student}
        totalFees={fees?.totalFees}
        paidSoFar={fees?.paidAmount}
      />

      <MarksheetModal
        isOpen={showMarksheet}
        onClose={() => setShowMarksheet(false)}
        student={student}
        examName="Terminal Examination (Mid-Term)"
        results={results}
      />
    </div>
  );
};

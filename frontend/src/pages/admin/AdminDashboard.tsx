import React, { useState, useEffect } from 'react';
import {
  Users, GraduationCap, CheckSquare, CreditCard, Bell,
  UserPlus, PlusCircle, ArrowUpRight, ChevronRight, FileText,
  Building2, TrendingUp, DollarSign
} from 'lucide-react';
import { api } from '../../services/api';
import { DashboardSummary, Student, Notice } from '../../types';
import { AdminTab } from '../../components/layout/Sidebar';

interface AdminDashboardProps {
  onNavigateTab: (tab: AdminTab) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const [summary, setSummary] = useState<DashboardSummary>({
    totalStudents: 5,
    totalTeachers: 3,
    classXIStudents: 2,
    classXIIStudents: 3,
    todayAttendancePercentage: 91.2,
    totalCollectedFees: 33000,
    totalPendingFees: 20500,
    recentNotices: []
  });

  const [recentStudents, setRecentStudents] = useState<Student[]>([]);

  useEffect(() => {
    api.getAdminSummary().then(setSummary);
    api.getStudents().then(list => setRecentStudents(list.slice(0, 4)));
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Welcome / Campus Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-4">
          <img
            src="/assets/mbjc-logo.png"
            alt="Mahatma Basweshwar Official College Logo"
            className="w-14 h-14 rounded-full shadow-md border-2 border-[#DCA58B] bg-white object-contain p-0.5 shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
                Principal & Administrative Office
              </span>
              <span className="text-xs text-[#88776C]">Session 2026–2027</span>
            </div>
            <h2 className="text-2xl font-black text-[#633B2E] mt-1">
              Mahatma Basweshwar Junior College
            </h2>
            <p className="text-xs text-[#88776C]">
              Devnandra, Taluka Pathri, District Parbhani • Maharashtra State Board
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigateTab('students')}
            className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" /> Add New Student
          </button>
          <button
            onClick={() => onNavigateTab('fees')}
            className="px-4 py-2 bg-[#FAF5EE] hover:bg-white text-[#633B2E] border border-[#E8D8CA] text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <CreditCard className="w-4 h-4 text-[#A94730]" /> Record Fee Payment
          </button>
        </div>
      </div>

      {/* ADMIN STATISTIC CARDS (6 Key Metrics as requested) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* 1. Total Students */}
        <div
          onClick={() => onNavigateTab('students')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#88776C] uppercase block">Total Students</span>
          <div className="text-2xl font-black text-[#633B2E] mt-1">{summary.totalStudents}</div>
          <span className="text-[10px] text-[#78815B] font-semibold">Active Enrolled</span>
        </div>

        {/* 2. Total Teachers */}
        <div
          onClick={() => onNavigateTab('teachers')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#88776C] uppercase block">Total Faculty</span>
          <div className="text-2xl font-black text-[#633B2E] mt-1">{summary.totalTeachers}</div>
          <span className="text-[10px] text-[#88776C]">Lecturers & HOD</span>
        </div>

        {/* 3. Class XI */}
        <div
          onClick={() => onNavigateTab('students')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#88776C] uppercase block">Class XI</span>
          <div className="text-2xl font-black text-[#633B2E] mt-1">{summary.classXIStudents}</div>
          <span className="text-[10px] text-[#88776C]">First Year (FyJC)</span>
        </div>

        {/* 4. Class XII */}
        <div
          onClick={() => onNavigateTab('students')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#88776C] uppercase block">Class XII (HSC)</span>
          <div className="text-2xl font-black text-[#633B2E] mt-1">{summary.classXIIStudents}</div>
          <span className="text-[10px] text-[#A94730] font-semibold">Board Exam Year</span>
        </div>

        {/* 5. Today's Attendance */}
        <div
          onClick={() => onNavigateTab('attendance')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#78815B] uppercase block">Attendance</span>
          <div className="text-2xl font-black text-[#78815B] mt-1">{summary.todayAttendancePercentage}%</div>
          <span className="text-[10px] text-[#78815B] font-semibold">Today's Presence</span>
        </div>

        {/* 6. Pending Fees */}
        <div
          onClick={() => onNavigateTab('fees')}
          className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <span className="text-[10px] font-bold text-[#853A2B] uppercase block">Pending Fees</span>
          <div className="text-2xl font-black text-[#853A2B] mt-1">₹{summary.totalPendingFees.toLocaleString('en-IN')}</div>
          <span className="text-[10px] text-[#88776C]">Collection Due</span>
        </div>
      </div>

      {/* TWO TO THREE SIMPLE CHARTS & PANELS AS REQUESTED */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Panel 1: Enrollment Distribution by Stream & Class (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">Student Distribution by Stream</h3>
              <p className="text-xs text-[#88776C]">Class XI & XII Active Enrollments</p>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF5EE] text-[#A94730] font-bold border border-[#E8D8CA]">
              MSBSHSE
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { stream: 'Science Stream (Physics, Chem, Math, Bio)', count: 3, pct: 60, color: 'bg-[#A94730]' },
              { stream: 'Commerce Stream (Accountancy, Economics, OCM)', count: 1, pct: 20, color: 'bg-[#78815B]' },
              { stream: 'Arts Stream (History, Political Science, Marathi)', count: 1, pct: 20, color: 'bg-[#DCA58B]' }
            ].map((st, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#39302C]">{st.stream}</span>
                  <span className="text-[#633B2E]">{st.count} ({st.pct}%)</span>
                </div>
                <div className="h-3 bg-[#FAF5EE] rounded-full overflow-hidden border border-[#E8D8CA]/60">
                  <div className={`h-full ${st.color} rounded-full`} style={{ width: `${st.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E8D8CA] text-xs">
            <div className="p-3 rounded-2xl bg-[#FAF5EE] text-center border border-[#E8D8CA]">
              <span className="text-[#88776C] text-[11px] block">Class XI Total</span>
              <strong className="text-base text-[#633B2E]">{summary.classXIStudents} Students</strong>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF5EE] text-center border border-[#E8D8CA]">
              <span className="text-[#88776C] text-[11px] block">Class XII (HSC) Total</span>
              <strong className="text-base text-[#A94730]">{summary.classXIIStudents} Students</strong>
            </div>
          </div>
        </div>

        {/* Panel 2: Fee Realization & Collection Status (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-[#633B2E] text-base">Fee Collection Overview</h3>
              <p className="text-xs text-[#88776C]">Academic Term 2026–2027</p>
            </div>
            <button
              onClick={() => onNavigateTab('fees')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              Fee Register →
            </button>
          </div>

          {/* Simple Financial Bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#78815B]">Collected: ₹{summary.totalCollectedFees.toLocaleString('en-IN')} (61.7%)</span>
              <span className="text-[#853A2B]">Pending: ₹{summary.totalPendingFees.toLocaleString('en-IN')} (38.3%)</span>
            </div>
            <div className="h-4 bg-[#FAF5EE] rounded-full overflow-hidden border border-[#E8D8CA] flex">
              <div className="bg-[#78815B] h-full" style={{ width: '61.7%' }}></div>
              <div className="bg-[#853A2B] h-full" style={{ width: '38.3%' }}></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E8D8CA] text-xs">
            <div className="p-3 rounded-2xl bg-[#EDF0E5] border border-[#D6DDC7]">
              <span className="text-[11px] text-[#78815B] font-bold uppercase block">Collected Cash / Bank</span>
              <div className="text-xl font-black text-[#78815B] mt-0.5">
                ₹{summary.totalCollectedFees.toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] text-[#78815B] mt-1">Receipts generated & logged</p>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
              <span className="text-[11px] text-amber-800 font-bold uppercase block">Remaining Balance</span>
              <div className="text-xl font-black text-[#853A2B] mt-0.5">
                ₹{summary.totalPendingFees.toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] text-amber-800 mt-1">Second installment notices sent</p>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER SECTION: RECENT ADMISSIONS & RECENT NOTICES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Admissions (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#A94730]" />
              <h3 className="font-extrabold text-[#633B2E] text-base">Recent Student Admissions</h3>
            </div>
            <button
              onClick={() => onNavigateTab('students')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              View All Students →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase text-[11px]">
                <tr>
                  <th className="py-2.5 px-3 rounded-l-xl">ID</th>
                  <th className="py-2.5 px-3">Student Name</th>
                  <th className="py-2.5 px-3">Class & Stream</th>
                  <th className="py-2.5 px-3 text-center">Roll No</th>
                  <th className="py-2.5 px-3 text-right rounded-r-xl">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {recentStudents.map((s) => (
                  <tr key={s.sixDigitId} className="hover:bg-[#FAF5EE]/40 transition">
                    <td className="py-2.5 px-3 font-mono font-bold text-[#A94730]">{s.sixDigitId}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#39302C]">{s.fullName}</td>
                    <td className="py-2.5 px-3 text-[#88776C]">{s.className} - {s.stream}</td>
                    <td className="py-2.5 px-3 text-center font-mono text-[#633B2E]">{s.rollNumber}</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF0E5] text-[#78815B]">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Notices (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#A94730]" />
              <h3 className="font-extrabold text-[#633B2E] text-base">Published Notices</h3>
            </div>
            <button
              onClick={() => onNavigateTab('notices')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              Manage Notices
            </button>
          </div>

          <div className="space-y-2.5">
            {summary.recentNotices.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/50 space-y-1">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="px-2 py-0.5 rounded-full bg-[#EDF0E5] text-[#78815B] font-bold">
                    {n.category}
                  </span>
                  <span className="text-[#88776C]">{n.publishedDate}</span>
                </div>
                <h5 className="font-bold text-xs text-[#633B2E] line-clamp-1">{n.title}</h5>
                <p className="text-[11px] text-[#39302C] line-clamp-2">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

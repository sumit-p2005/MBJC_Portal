import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, CheckSquare, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { AttendanceRecord, Student } from '../../types';

export const StudentAttendance: React.FC = () => {
  const { profile } = useAuth();
  const student = profile as Student | null;

  const [data, setData] = useState<{
    totalLectures: number;
    attendedLectures: number;
    attendancePercentage: number;
    records: AttendanceRecord[];
  }>({
    totalLectures: 30,
    attendedLectures: 27,
    attendancePercentage: 90.0,
    records: []
  });

  const [selectedMonth, setSelectedMonth] = useState('November 2026');

  useEffect(() => {
    if (student) {
      api.getStudentAttendance(student.sixDigitId).then(setData);
    }
  }, [student]);

  // Generate calendar days for November 2026
  const calendarDays = [
    { day: 1, status: 'Sunday' },
    { day: 2, status: 'Present' },
    { day: 3, status: 'Present' },
    { day: 4, status: 'Present' },
    { day: 5, status: 'Present' },
    { day: 6, status: 'Late' },
    { day: 7, status: 'Present' },
    { day: 8, status: 'Sunday' },
    { day: 9, status: 'Present' },
    { day: 10, status: 'Present' },
    { day: 11, status: 'Present' },
    { day: 12, status: 'Absent' },
    { day: 13, status: 'Present' },
    { day: 14, status: 'Present' },
    { day: 15, status: 'Sunday' },
    { day: 16, status: 'Present' },
    { day: 17, status: 'Present' },
    { day: 18, status: 'Present' },
    { day: 19, status: 'Present' },
    { day: 20, status: 'Present' },
    { day: 21, status: 'Present' },
    { day: 22, status: 'Sunday' },
    { day: 23, status: 'Present' },
    { day: 24, status: 'Present' },
    { day: 25, status: 'Present' },
    { day: 26, status: 'Present' },
    { day: 27, status: 'Late' },
    { day: 28, status: 'Present' },
    { day: 29, status: 'Sunday' },
    { day: 30, status: 'Present' }
  ];

  const subjectBreakdown = [
    { subject: 'Physics (PHY101)', teacher: 'Prof. R. K. Kendre', total: 24, attended: 22, pct: 91.7 },
    { subject: 'Chemistry (CHE101)', teacher: 'Prof. S. M. Deshmukh', total: 24, attended: 21, pct: 87.5 },
    { subject: 'Mathematics & Statistics (MTH101)', teacher: 'Prof. R. K. Kendre', total: 24, attended: 23, pct: 95.8 },
    { subject: 'Biology (BIO101)', teacher: 'Prof. S. M. Deshmukh', total: 20, attended: 18, pct: 90.0 },
    { subject: 'English (ENG101)', teacher: 'Prof. V. N. Kulkarni', total: 18, attended: 17, pct: 94.4 },
    { subject: 'Marathi (MAR101)', teacher: 'Prof. V. N. Kulkarni', total: 18, attended: 17, pct: 94.4 }
  ];

  const presentCount = calendarDays.filter(d => d.status === 'Present').length;
  const absentCount = calendarDays.filter(d => d.status === 'Absent').length;
  const lateCount = calendarDays.filter(d => d.status === 'Late').length;

  return (
    <div className="space-y-6">
      {/* Header Overview */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Official Roll Call Record
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Student Attendance Portal</h2>
          <p className="text-xs text-[#88776C]">
            Mandatory HSC Board requirement is minimum 75% attendance to qualify for Maharashtra State Board exams.
          </p>
        </div>

        {/* Big percentage pill */}
        <div className="px-5 py-3 rounded-2xl bg-[#EDF0E5] border border-[#D6DDC7] text-right">
          <span className="text-xs text-[#78815B] font-semibold block">Cumulative Attendance</span>
          <span className="text-3xl font-black text-[#78815B]">{data.attendancePercentage}%</span>
          <span className="text-[10px] text-[#78815B] font-bold block">ELIGIBLE FOR HSC BOARD EXAM</span>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs font-bold text-[#88776C] uppercase">Total Days</span>
          <div className="text-2xl font-black text-[#633B2E] mt-1">{calendarDays.filter(d => d.status !== 'Sunday').length}</div>
          <span className="text-[11px] text-[#88776C]">Working college days</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs font-bold text-[#78815B] uppercase flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#78815B]"></span> Present Days
          </span>
          <div className="text-2xl font-black text-[#78815B] mt-1">{presentCount}</div>
          <span className="text-[11px] text-[#78815B] font-medium">Regular attendance</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs font-bold text-red-700 uppercase flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> Absent Days
          </span>
          <div className="text-2xl font-black text-red-700 mt-1">{absentCount}</div>
          <span className="text-[11px] text-red-700 font-medium">Leave or missed</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs font-bold text-amber-700 uppercase flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Late Mark
          </span>
          <div className="text-2xl font-black text-amber-700 mt-1">{lateCount}</div>
          <span className="text-[11px] text-amber-700 font-medium">Delayed arrivals</span>
        </div>
      </div>

      {/* Monthly Attendance Calendar */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-[#A94730]" /> Monthly Calendar View ({selectedMonth})
            </h3>
            <p className="text-xs text-[#88776C]">Color-coded attendance registry</p>
          </div>

          {/* Color Legend */}
          <div className="flex items-center gap-3 text-xs bg-[#FAF5EE] px-3 py-1.5 rounded-xl border border-[#E8D8CA]">
            <span className="flex items-center gap-1 text-[#39302C]">
              <span className="w-3 h-3 rounded-md bg-[#78815B]"></span> Present
            </span>
            <span className="flex items-center gap-1 text-[#39302C]">
              <span className="w-3 h-3 rounded-md bg-red-600"></span> Absent
            </span>
            <span className="flex items-center gap-1 text-[#39302C]">
              <span className="w-3 h-3 rounded-md bg-amber-500"></span> Late
            </span>
            <span className="flex items-center gap-1 text-[#88776C]">
              <span className="w-3 h-3 rounded-md bg-[#E8D8CA]"></span> Holiday/Sun
            </span>
          </div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="font-bold text-[#633B2E] py-1">
              {d}
            </div>
          ))}

          {/* Blank offsets for 1st November (Sunday) */}
          {calendarDays.map((c) => {
            let color = 'bg-[#EDF0E5] text-[#78815B] border-[#D6DDC7]';
            if (c.status === 'Sunday') color = 'bg-[#FAF5EE] text-[#88776C] border-[#E8D8CA] opacity-60';
            else if (c.status === 'Absent') color = 'bg-red-50 text-red-700 border-red-200 font-bold';
            else if (c.status === 'Late') color = 'bg-amber-50 text-amber-800 border-amber-200 font-bold';

            return (
              <div
                key={c.day}
                className={`p-2.5 rounded-xl border ${color} flex flex-col items-center justify-center transition hover:scale-105`}
              >
                <span className="font-bold text-xs">{c.day}</span>
                <span className="text-[9px] mt-0.5 uppercase tracking-tighter truncate max-w-full">
                  {c.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subject-Wise Attendance Breakdown Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div>
          <h3 className="font-extrabold text-[#633B2E] text-base">Subject-Wise Roll Call Breakdown</h3>
          <p className="text-xs text-[#88776C]">Detailed lecture-by-lecture audit</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Subject</th>
                <th className="py-3 px-4">Lecturer</th>
                <th className="py-3 px-4 text-center">Conducted</th>
                <th className="py-3 px-4 text-center">Attended</th>
                <th className="py-3 px-4 text-center">Percentage</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {subjectBreakdown.map((s, idx) => (
                <tr key={idx} className="hover:bg-[#FAF5EE]/50 transition">
                  <td className="py-3 px-4 font-bold text-[#633B2E]">{s.subject}</td>
                  <td className="py-3 px-4 text-[#88776C]">{s.teacher}</td>
                  <td className="py-3 px-4 text-center font-semibold text-[#39302C]">{s.total}</td>
                  <td className="py-3 px-4 text-center font-bold text-[#78815B]">{s.attended}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-bold text-[#39302C]">{s.pct}%</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF0E5] text-[#78815B]">
                      {s.pct >= 75 ? 'Qualified' : 'Low Attendance'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

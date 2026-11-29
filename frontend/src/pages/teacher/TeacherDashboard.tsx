import React, { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Users, Clock, CheckSquare,
  AlertCircle, Bell, ChevronRight, Award, CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Teacher, TimetableEntry, Notice } from '../../types';
import { TeacherTab } from '../../components/layout/Sidebar';

interface TeacherDashboardProps {
  onNavigateTab: (tab: TeacherTab) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onNavigateTab }) => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [totalStudents, setTotalStudents] = useState<number>(5);

  useEffect(() => {
    if (teacher) {
      api.getTimetable(undefined, undefined, undefined, teacher.fullName).then(setTimetable);
      api.getNotices('Teachers').then(setNotices);
      api.getStudents().then(list => setTotalStudents(list.length));
    }
  }, [teacher]);

  const assignedClasses = teacher?.assignedClasses || ['Class XI Science', 'Class XII Science'];
  const assignedSubjects = teacher?.assignedSubjects || ['Physics (PHY101)', 'Mathematics (MTH101)'];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Faculty & Department Portal
          </span>
          <h2 className="text-2xl font-black text-[#633B2E] mt-1">
            Welcome, {teacher?.fullName || 'Lecturer'}!
          </h2>
          <p className="text-xs text-[#88776C] mt-0.5">
            {teacher?.designation} • Department of Physics & Sciences • ID: <strong className="font-mono text-[#633B2E]">{teacher?.sixDigitId}</strong>
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onNavigateTab('attendance')}
            className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <CheckSquare className="w-4 h-4" /> Mark Daily Attendance
          </button>
          <button
            onClick={() => onNavigateTab('marks')}
            className="px-4 py-2 bg-[#FAF5EE] hover:bg-white text-[#633B2E] border border-[#E8D8CA] text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#A94730]" /> Enter Marks
          </button>
        </div>
      </div>

      {/* DASHBOARD STATISTIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Assigned Classes */}
        <div
          onClick={() => onNavigateTab('classes')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Assigned Classes</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EE] text-[#A94730] flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#633B2E]">
            {assignedClasses.length}
          </div>
          <p className="text-[11px] text-[#88776C] mt-1 truncate">
            {assignedClasses.join(', ')}
          </p>
        </div>

        {/* 2. Assigned Subjects */}
        <div
          onClick={() => onNavigateTab('classes')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Assigned Subjects</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EE] text-[#633B2E] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#633B2E]">
            {assignedSubjects.length}
          </div>
          <p className="text-[11px] text-[#88776C] mt-1 truncate">
            {assignedSubjects.join(', ')}
          </p>
        </div>

        {/* 3. Total Students */}
        <div
          onClick={() => onNavigateTab('classes')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Enrolled Students</span>
            <div className="w-8 h-8 rounded-xl bg-[#EDF0E5] text-[#78815B] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#78815B]">
            {totalStudents}
          </div>
          <p className="text-[11px] text-[#78815B] mt-1 font-semibold">
            In Assigned Batches
          </p>
        </div>

        {/* 4. Today's Lectures */}
        <div
          onClick={() => onNavigateTab('timetable')}
          className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#88776C] uppercase">Today's Lectures</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EE] text-[#853A2B] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#853A2B]">
            2 Lectures
          </div>
          <p className="text-[11px] text-[#88776C] mt-1">
            Room 101 & Physics Lab
          </p>
        </div>
      </div>

      {/* TODAY'S TIMETABLE & ATTENDANCE PENDING NOTIFICATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Timetable (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#A94730]" />
              <h3 className="font-extrabold text-[#633B2E] text-base">Today's Lecture Schedule</h3>
            </div>
            <button
              onClick={() => onNavigateTab('timetable')}
              className="text-xs font-semibold text-[#A94730] hover:underline"
            >
              Full Week View
            </button>
          </div>

          <div className="space-y-2.5">
            {[
              {
                period: 1,
                time: '10:30 AM - 11:15 AM',
                subject: 'Physics (PHY101)',
                classStr: 'Class XII Science (Div A)',
                room: 'Room 101',
                status: 'Completed'
              },
              {
                period: 3,
                time: '12:00 PM - 12:45 PM',
                subject: 'Mathematics & Statistics (MTH101)',
                classStr: 'Class XII Science (Div A)',
                room: 'Room 101',
                status: 'Upcoming'
              }
            ].map((slot, i) => (
              <div key={i} className="p-3.5 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/50 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-[#A94730] text-white font-bold text-xs flex items-center justify-center">
                    #{slot.period}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#633B2E]">{slot.subject}</h5>
                    <p className="text-[11px] text-[#88776C]">{slot.classStr} • {slot.room}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-[#A94730] px-2 py-0.5 bg-white rounded-md border border-[#E8D8CA] block">
                    {slot.time}
                  </span>
                  <span className={`text-[10px] font-semibold mt-1 inline-block ${
                    slot.status === 'Completed' ? 'text-[#78815B]' : 'text-amber-700'
                  }`}>
                    {slot.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Pending Alert & Quick Actions (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div>
            <h3 className="font-extrabold text-[#633B2E] text-base">Attendance Status</h3>
            <p className="text-xs text-[#88776C]">Daily roll-call tracking</p>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <AlertCircle className="w-4 h-4 text-amber-700" />
              <span>Pending Roll Call Submission</span>
            </div>
            <p className="text-xs text-amber-800 leading-normal">
              Attendance for <strong>Class XII Science (Div A) - Mathematics</strong> for today has not been finalized yet.
            </p>
            <button
              onClick={() => onNavigateTab('attendance')}
              className="mt-2 w-full py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              Open Attendance Register
            </button>
          </div>

          <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] rounded-2xl">
            <span className="text-[11px] font-bold text-[#78815B] uppercase block">Examination Grading</span>
            <p className="text-xs text-[#39302C] mt-1 leading-normal">
              First Unit Test marks for Class XII Science are completed. You can prepare Terminal Examination question evaluations under Marks Entry.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Notices */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#A94730]" />
            <h3 className="font-extrabold text-[#633B2E] text-base">Faculty Circulars & Administrative Orders</h3>
          </div>
          <button
            onClick={() => onNavigateTab('notices')}
            className="text-xs font-semibold text-[#A94730] hover:underline"
          >
            View All Circulars
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {notices.slice(0, 3).map((n) => (
            <div key={n.id} className="p-4 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/60 space-y-2">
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
  );
};

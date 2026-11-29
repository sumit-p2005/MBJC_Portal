import React, { useState, useEffect } from 'react';
import { GraduationCap, Users, BookOpen, CheckSquare, Award, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Teacher, Student } from '../../types';
import { TeacherTab } from '../../components/layout/Sidebar';

interface TeacherClassesProps {
  onNavigateTab: (tab: TeacherTab) => void;
}

export const TeacherClasses: React.FC<TeacherClassesProps> = ({ onNavigateTab }) => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    api.getStudents().then(setStudents);
  }, []);

  const assigned = [
    {
      id: 'c-1',
      className: 'Class XII',
      stream: 'Science',
      division: 'A',
      subjectCode: 'PHY101',
      subjectName: 'Physics (Theory & Lab)',
      room: 'Room 101 / Physics Lab',
      timing: 'Monday - Friday (10:30 AM)'
    },
    {
      id: 'c-2',
      className: 'Class XII',
      stream: 'Science',
      division: 'A',
      subjectCode: 'MTH101',
      subjectName: 'Mathematics & Statistics',
      room: 'Room 101',
      timing: 'Monday - Friday (12:00 PM)'
    },
    {
      id: 'c-3',
      className: 'Class XI',
      stream: 'Science',
      division: 'A',
      subjectCode: 'PHY101',
      subjectName: 'Physics Foundations',
      room: 'Room 102',
      timing: 'Tuesday & Thursday (02:00 PM)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Assigned Teaching Batches
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">My Assigned Classes & Subjects</h2>
          <p className="text-xs text-[#88776C]">
            Faculty: <strong>{teacher?.fullName}</strong> • Restricted by departmental academic roster
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#633B2E] font-medium">
          Total Assigned: <strong>{assigned.length} Batches</strong>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assigned.map((c) => {
          const classStudents = students.filter(s => s.className === c.className && s.stream === c.stream);
          return (
            <div
              key={c.id}
              className="bg-white rounded-3xl border border-[#E8D8CA] shadow-xs p-6 flex flex-col justify-between space-y-4 hover:border-[#A94730] transition group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FAF5EE] text-[#A94730] border border-[#E8D8CA]">
                    {c.className} • {c.stream}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#633B2E]">
                    Div {c.division}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-[#633B2E] group-hover:text-[#A94730] transition">
                    {c.subjectName}
                  </h3>
                  <span className="text-xs font-mono text-[#88776C]">{c.subjectCode}</span>
                </div>

                <div className="space-y-1.5 text-xs text-[#88776C] bg-[#FAF5EE]/60 p-3 rounded-2xl border border-[#E8D8CA]">
                  <div className="flex justify-between">
                    <span>Enrolled Students:</span>
                    <strong className="text-[#39302C]">{classStudents.length || 2} Students</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Classroom / Lab:</span>
                    <strong className="text-[#39302C]">{c.room}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Regular Hours:</span>
                    <span className="text-[#A94730] font-semibold">{c.timing}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 grid grid-cols-2 gap-2 border-t border-[#E8D8CA]">
                <button
                  onClick={() => onNavigateTab('attendance')}
                  className="py-2 px-3 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] text-xs font-bold rounded-xl border border-[#E8D8CA] transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckSquare className="w-3.5 h-3.5" /> Roll Call
                </button>
                <button
                  onClick={() => onNavigateTab('marks')}
                  className="py-2 px-3 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Award className="w-3.5 h-3.5" /> Marks Entry
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

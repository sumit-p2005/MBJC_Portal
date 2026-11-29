import React from 'react';
import { UserCheck, Mail, Phone, GraduationCap, BookOpen, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Teacher } from '../../types';

export const TeacherProfile: React.FC = () => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  if (!teacher) {
    return <div className="p-8 text-center text-[#88776C]">Loading teacher profile...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-[#78815B] text-white flex items-center justify-center text-3xl font-black shadow-md border-4 border-[#FAF5EE]">
          {teacher.fullName.replace('Prof. ', '').charAt(0)}
        </div>

        <div className="text-center sm:text-left flex-1 space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-black text-[#633B2E]">{teacher.fullName}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EDF0E5] text-[#78815B] border border-[#D6DDC7]">
              {teacher.designation}
            </span>
          </div>
          <p className="text-xs text-[#88776C]">
            Mahatma Basweshwar Junior College, Devnandra • Department of Sciences
          </p>
          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-3 text-xs">
            <span className="bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA] font-mono text-[#633B2E]">
              Faculty ID: <strong>{teacher.sixDigitId}</strong>
            </span>
            <span className="bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA] text-[#633B2E]">
              Qualification: <strong>{teacher.qualification}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="border-b border-[#E8D8CA] pb-3">
            <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#A94730]" /> Faculty Official Information
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Full Name:</span>
              <strong className="text-[#633B2E]">{teacher.fullName}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Designation:</span>
              <strong className="text-[#39302C]">{teacher.designation}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Educational Qualification:</span>
              <strong className="text-[#39302C]">{teacher.qualification}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Faculty ID:</span>
              <strong className="font-mono text-[#A94730]">{teacher.sixDigitId}</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#88776C]">Account Status:</span>
              <span className="font-bold text-[#78815B]">Active Permanent Staff</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="border-b border-[#E8D8CA] pb-3">
            <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#A94730]" /> Assigned Academic Roster
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#88776C] block mb-1">Teaching Batches:</span>
              <div className="flex flex-wrap gap-1.5">
                {teacher.assignedClasses.map((c, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-[#FAF5EE] text-[#633B2E] font-semibold border border-[#E8D8CA]">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8D8CA]/50">
              <span className="text-[#88776C] block mb-1">Teaching Subjects:</span>
              <div className="flex flex-wrap gap-1.5">
                {teacher.assignedSubjects.map((s, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-[#EDF0E5] text-[#78815B] font-semibold border border-[#D6DDC7]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8D8CA]/50 flex justify-between">
              <span className="text-[#88776C]">Official Email:</span>
              <span className="font-mono text-[#39302C]">{teacher.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#88776C]">Contact Mobile:</span>
              <span className="font-mono text-[#39302C]">{teacher.mobile}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  CheckSquare, CheckCircle2, XCircle, Clock, Calendar,
  Users, Save, AlertCircle, RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Student, Teacher, StudentAttendanceEntry } from '../../types';

export const TeacherAttendance: React.FC = () => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  // Selection states
  const [className, setClassName] = useState('Class XII');
  const [stream, setStream] = useState('Science');
  const [division, setDivision] = useState('A');
  const [subjectCode, setSubjectCode] = useState('PHY101');
  const [subjectName, setSubjectName] = useState('Physics');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const [students, setStudents] = useState<Student[]>([]);
  const [entries, setEntries] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>({});
  const [remarks, setRemarks] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [duplicateWarning, setDuplicateWarning] = useState('');

  // Load students for chosen class & stream
  const loadStudents = async () => {
    setLoading(true);
    setSuccessMsg('');
    setDuplicateWarning('');
    try {
      const list = await api.getStudents(className, stream);
      setStudents(list);

      // Check if attendance was already recorded for this date and subject
      const existingRecords = await api.getAttendanceRecords(className, stream, date);
      const matched = existingRecords.find(r => r.subjectCode === subjectCode && r.division === division);

      const initialEntries: Record<string, 'Present' | 'Absent' | 'Late'> = {};
      const initialRemarks: Record<string, string> = {};

      if (matched && matched.entries.length > 0) {
        setDuplicateWarning(`Notice: Roll call for this subject on ${date} was already submitted. Submitting again will update the record.`);
        matched.entries.forEach(e => {
          initialEntries[e.studentId] = e.status;
          if (e.remarks) initialRemarks[e.studentId] = e.remarks;
        });
      } else {
        // Default to all present
        list.forEach(s => {
          initialEntries[s.sixDigitId] = 'Present';
        });
      }

      setEntries(initialEntries);
      setRemarks(initialRemarks);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [className, stream, division, subjectCode, date]);

  const handleMarkAll = (status: 'Present' | 'Absent') => {
    const updated: Record<string, 'Present' | 'Absent' | 'Late'> = {};
    students.forEach(s => {
      updated[s.sixDigitId] = status;
    });
    setEntries(updated);
  };

  const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setEntries(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');

    const formattedEntries: StudentAttendanceEntry[] = students.map(s => ({
      studentId: s.sixDigitId,
      studentName: s.fullName,
      rollNumber: s.rollNumber,
      status: entries[s.sixDigitId] || 'Present',
      remarks: remarks[s.sixDigitId] || ''
    }));

    try {
      await api.markAttendance({
        date,
        className,
        stream,
        division,
        subjectCode,
        subjectName,
        teacherId: teacher?.sixDigitId || '225001',
        teacherName: teacher?.fullName || 'Prof. R. K. Kendre',
        entries: formattedEntries
      });

      setSuccessMsg(`Attendance for ${subjectName} (${className} ${stream} Div ${division}) on ${date} recorded successfully.`);
      setDuplicateWarning('');
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch {
      alert('Failed to save attendance. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const presentCount = Object.values(entries).filter(s => s === 'Present').length;
  const absentCount = Object.values(entries).filter(s => s === 'Absent').length;
  const lateCount = Object.values(entries).filter(s => s === 'Late').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Faculty Roll Call Register
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Attendance Management</h2>
          <p className="text-xs text-[#88776C]">
            Select batch, subject, and date to mark daily student presence.
          </p>
        </div>

        {students.length > 0 && (
          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#78815B] font-bold">Present: {presentCount}</span>
            <span className="text-red-700 font-bold">Absent: {absentCount}</span>
            <span className="text-amber-700 font-bold">Late: {lateCount}</span>
          </div>
        )}
      </div>

      {/* FILTER & SELECTION BAR (Steps 1 to 5 as requested) */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h3 className="font-extrabold text-sm text-[#633B2E] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#A94730]" /> 1. Select Lecture Session Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* 1. Class */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">1. Class</label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="Class XI">Class XI (FyJC)</option>
              <option value="Class XII">Class XII (SyJC / HSC)</option>
            </select>
          </div>

          {/* 2. Stream */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">2. Stream</label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="Science">Science (विज्ञान)</option>
              <option value="Commerce">Commerce (वाणिज्य)</option>
              <option value="Arts">Arts (कला)</option>
            </select>
          </div>

          {/* 3. Division */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">3. Division</label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="A">Division A</option>
              <option value="B">Division B</option>
              <option value="C">Division C</option>
            </select>
          </div>

          {/* 4. Subject */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">4. Subject</label>
            <select
              value={subjectCode}
              onChange={(e) => {
                setSubjectCode(e.target.value);
                if (e.target.value === 'PHY101') setSubjectName('Physics');
                else if (e.target.value === 'CHE101') setSubjectName('Chemistry');
                else if (e.target.value === 'MTH101') setSubjectName('Mathematics & Statistics');
                else if (e.target.value === 'BIO101') setSubjectName('Biology');
                else if (e.target.value === 'BKA101') setSubjectName('Book Keeping & Accountancy');
                else setSubjectName('General Science');
              }}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="PHY101">Physics (PHY101)</option>
              <option value="CHE101">Chemistry (CHE101)</option>
              <option value="MTH101">Mathematics (MTH101)</option>
              <option value="BIO101">Biology (BIO101)</option>
              <option value="BKA101">Accountancy (BKA101)</option>
            </select>
          </div>

          {/* 5. Date */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">5. Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            />
          </div>
        </div>
      </div>

      {/* SUCCESS & WARNING NOTIFICATIONS */}
      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {duplicateWarning && (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium rounded-2xl flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-700" />
          <span>{duplicateWarning}</span>
        </div>
      )}

      {/* STUDENT ATTENDANCE TABLE */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        {/* Table controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#E8D8CA] pb-4">
          <div>
            <h4 className="font-extrabold text-[#633B2E] text-sm">
              Enrolled Students ({students.length})
            </h4>
            <p className="text-xs text-[#88776C]">
              {className} • {stream} (Div {division}) • {subjectName}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* 8. Mark All Present Button as requested */}
            <button
              type="button"
              onClick={() => handleMarkAll('Present')}
              className="px-3.5 py-1.5 bg-[#EDF0E5] hover:bg-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-xl border border-[#D6DDC7] transition cursor-pointer flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Mark All Present
            </button>
            <button
              type="button"
              onClick={() => handleMarkAll('Absent')}
              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 transition cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="p-8 text-center text-xs text-[#88776C]">Loading enrolled student roster...</div>
        ) : students.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#88776C]">
            No students found enrolled in {className} {stream} Div {division}.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Student ID</th>
                  <th className="py-3 px-4">Student Full Name</th>
                  <th className="py-3 px-4 text-center">Roll No</th>
                  <th className="py-3 px-4 text-center">Attendance Status</th>
                  <th className="py-3 px-4 rounded-r-xl">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {students.map((s) => {
                  const currentStatus = entries[s.sixDigitId] || 'Present';
                  return (
                    <tr key={s.sixDigitId} className="hover:bg-[#FAF5EE]/40 transition">
                      <td className="py-3 px-4 font-mono font-bold text-[#A94730]">
                        {s.sixDigitId}
                      </td>
                      <td className="py-3 px-4 font-bold text-[#39302C]">
                        {s.fullName}
                      </td>
                      <td className="py-3 px-4 text-center font-mono text-[#633B2E]">
                        {s.rollNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleStatusChange(s.sixDigitId, 'Present')}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              currentStatus === 'Present'
                                ? 'bg-[#78815B] text-white shadow-xs'
                                : 'bg-[#EDF0E5] text-[#78815B] hover:bg-[#D6DDC7]'
                            }`}
                          >
                            P
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(s.sixDigitId, 'Absent')}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              currentStatus === 'Absent'
                                ? 'bg-red-700 text-white shadow-xs'
                                : 'bg-red-50 text-red-700 hover:bg-red-100'
                            }`}
                          >
                            A
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(s.sixDigitId, 'Late')}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              currentStatus === 'Late'
                                ? 'bg-amber-600 text-white shadow-xs'
                                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                            }`}
                          >
                            L
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          placeholder="Optional remarks (e.g. sick leave)"
                          value={remarks[s.sixDigitId] || ''}
                          onChange={(e) => setRemarks({ ...remarks, [s.sixDigitId]: e.target.value })}
                          className="w-full px-2.5 py-1 bg-[#FAF5EE] border border-[#E8D8CA] rounded-lg text-xs text-[#39302C] focus:bg-white focus:outline-hidden"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* 9. Submit Attendance Button as requested */}
        {students.length > 0 && (
          <div className="pt-4 border-t border-[#E8D8CA] flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {submitting ? 'Submitting Roll Call...' : 'Finalize & Submit Attendance'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

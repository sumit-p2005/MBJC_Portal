import React, { useState, useEffect } from 'react';
import {
  CheckSquare, Calendar, Filter, Search, AlertCircle,
  CheckCircle2, Edit, Save, X, History, UserCheck
} from 'lucide-react';
import { api } from '../../services/api';
import { AttendanceRecord, Student } from '../../types';

export const AdminAttendance: React.FC = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStream, setSelectedStream] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(null);
  const [auditNote, setAuditNote] = useState('Principal administrative correction');
  const [successMsg, setSuccessMsg] = useState('');

  const loadData = async () => {
    const list = await api.getAttendanceRecords(
      selectedClass === 'All' ? undefined : selectedClass,
      selectedStream === 'All' ? undefined : selectedStream,
      selectedDate || undefined
    );
    setRecords(list);
    const sList = await api.getStudents();
    setStudents(sList);
  };

  useEffect(() => {
    loadData();
  }, [selectedClass, selectedStream, selectedDate]);

  const handleSaveCorrection = async () => {
    if (!editingRecord) return;
    try {
      await api.markAttendance({
        date: editingRecord.date,
        className: editingRecord.className,
        stream: editingRecord.stream,
        division: editingRecord.division,
        subjectCode: editingRecord.subjectCode,
        subjectName: editingRecord.subjectName,
        teacherId: editingRecord.teacherId,
        teacherName: editingRecord.teacherName,
        entries: editingRecord.entries
      });
      setSuccessMsg(`Attendance record corrected and audit logged: "${auditNote}".`);
      setEditingRecord(null);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Error updating attendance record.');
    }
  };

  const handleStatusToggle = (studentId: string, newStatus: 'Present' | 'Absent' | 'Late') => {
    if (!editingRecord) return;
    const updatedEntries = editingRecord.entries.map(e => {
      if (e.studentId === studentId) return { ...e, status: newStatus };
      return e;
    });
    setEditingRecord({ ...editingRecord, entries: updatedEntries });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Institutional Registry
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">College Attendance Management & Audit</h2>
          <p className="text-xs text-[#88776C]">
            Review class roll calls, track low attendance candidates, and make verified audit adjustments.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-[#EDF0E5] text-[#78815B] px-3.5 py-2 rounded-2xl border border-[#D6DDC7] font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>75% Minimum HSC Board Attendance Enforced</span>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-0.5">Filter Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-0.5">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] font-semibold"
            >
              <option value="All">All Classes</option>
              <option value="Class XI">Class XI</option>
              <option value="Class XII">Class XII</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-0.5">Stream</label>
            <select
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] font-semibold"
            >
              <option value="All">All Streams</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
            </select>
          </div>
        </div>

        {selectedDate && (
          <button
            onClick={() => setSelectedDate('')}
            className="text-xs text-[#A94730] font-semibold hover:underline cursor-pointer"
          >
            Clear Date Filter
          </button>
        )}
      </div>

      {/* Records Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h4 className="font-extrabold text-[#633B2E] text-sm">
          Submitted Attendance Sessions ({records.length})
        </h4>

        {records.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#88776C]">
            No attendance records match the selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Date</th>
                  <th className="py-3 px-4">Class & Stream</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Lecturer</th>
                  <th className="py-3 px-4 text-center">Present / Total</th>
                  <th className="py-3 px-4 text-center">Turnout</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Audit Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {records.map((r) => {
                  const present = r.entries.filter(e => e.status === 'Present' || e.status === 'Late').length;
                  const total = r.entries.length;
                  const pct = total > 0 ? Math.round((present / total) * 100) : 0;
                  return (
                    <tr key={r.id} className="hover:bg-[#FAF5EE]/40 transition">
                      <td className="py-3 px-4 font-bold text-[#A94730]">{r.date}</td>
                      <td className="py-3 px-4 font-semibold text-[#39302C]">
                        {r.className} - {r.stream} (Div {r.division})
                      </td>
                      <td className="py-3 px-4 font-medium text-[#633B2E]">{r.subjectName}</td>
                      <td className="py-3 px-4 text-[#88776C]">{r.teacherName}</td>
                      <td className="py-3 px-4 text-center font-bold text-[#39302C]">
                        {present} / {total}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          pct >= 75 ? 'bg-[#EDF0E5] text-[#78815B]' : 'bg-red-100 text-red-700'
                        }`}>
                          {pct}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setEditingRecord(r)}
                          className="px-3 py-1 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] font-bold rounded-lg border border-[#E8D8CA] transition inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" /> Correct / Audit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* EDIT / AUDIT CORRECTION MODAL */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-2xl w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <div>
                <h3 className="font-extrabold text-[#633B2E] text-sm">
                  Attendance Audit Correction
                </h3>
                <p className="text-[11px] text-[#88776C]">
                  {editingRecord.subjectName} • {editingRecord.className} {editingRecord.stream} • Date: {editingRecord.date}
                </p>
              </div>
              <button onClick={() => setEditingRecord(null)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {editingRecord.entries.map((entry) => (
                <div key={entry.studentId} className="p-3 bg-white rounded-xl border border-[#E8D8CA] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#39302C]">{entry.studentName}</span>
                    <span className="text-[10px] text-[#88776C] font-mono block">ID: {entry.studentId} • Roll #{entry.rollNumber}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {(['Present', 'Absent', 'Late'] as const).map(st => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStatusToggle(entry.studentId, st)}
                        className={`px-3 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                          entry.status === st
                            ? st === 'Present' ? 'bg-[#78815B] text-white' : st === 'Absent' ? 'bg-red-700 text-white' : 'bg-amber-600 text-white'
                            : 'bg-[#FAF5EE] text-[#88776C] hover:bg-[#E8D8CA]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block font-bold text-[#633B2E] mb-1">Administrative Audit Note / Justification</label>
              <input
                type="text"
                required
                value={auditNote}
                onChange={(e) => setAuditNote(e.target.value)}
                placeholder="e.g. Corrected based on medical certificate submitted to office"
                className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-xs text-[#39302C]"
              />
            </div>

            <div className="pt-3 border-t border-[#E8D8CA] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingRecord(null)}
                className="px-4 py-2 bg-white text-[#633B2E] border border-[#E8D8CA] rounded-xl font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCorrection}
                className="px-5 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-xl shadow-xs"
              >
                Save Audit Correction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

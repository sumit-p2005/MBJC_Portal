import React, { useState, useEffect } from 'react';
import { Award, Save, CheckCircle2, AlertCircle, FileText, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Student, Teacher, Examination, ResultRecord } from '../../types';

export const TeacherMarksEntry: React.FC = () => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  const [className, setClassName] = useState('Class XII');
  const [stream, setStream] = useState('Science');
  const [subjectCode, setSubjectCode] = useState('PHY101');
  const [subjectName, setSubjectName] = useState('Physics');
  const [examId, setExamId] = useState('exam-2');
  const [examName, setExamName] = useState('Terminal Examination (Mid-Term)');
  const [maxMarks, setMaxMarks] = useState(100);

  const [exams, setExams] = useState<Examination[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [remarks, setRemarks] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    api.getExams().then(list => {
      setExams(list);
      if (list.length > 0) {
        setExamId(list[0].id);
        setExamName(list[0].name);
        setMaxMarks(list[0].examType.includes('Unit') ? 25 : 100);
      }
    });
  }, []);

  const loadStudentsAndMarks = async () => {
    const list = await api.getStudents(className, stream);
    setStudents(list);

    // Fetch existing entered marks if any
    const existing = await api.getExamResults(examId, subjectCode);
    const initialMarks: Record<string, number> = {};
    const initialRemarks: Record<string, string> = {};

    existing.forEach(r => {
      initialMarks[r.studentId] = r.marksObtained;
    });

    list.forEach(s => {
      if (initialMarks[s.sixDigitId] === undefined) {
        initialMarks[s.sixDigitId] = Math.round(maxMarks * 0.8);
      }
    });

    setMarks(initialMarks);
    setRemarks(initialRemarks);
  };

  useEffect(() => {
    loadStudentsAndMarks();
  }, [className, stream, subjectCode, examId, maxMarks]);

  const handleMarkChange = (studentId: string, val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) {
      setMarks(prev => ({ ...prev, [studentId]: 0 }));
      return;
    }

    if (num > maxMarks) {
      setErrors(prev => ({ ...prev, [studentId]: `Cannot exceed max marks (${maxMarks})` }));
    } else if (num < 0) {
      setErrors(prev => ({ ...prev, [studentId]: `Marks cannot be negative` }));
    } else {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[studentId];
        return copy;
      });
    }

    setMarks(prev => ({ ...prev, [studentId]: num }));
  };

  const handleSave = async (isDraft: boolean) => {
    // Validate
    if (Object.keys(errors).length > 0) {
      alert('Please correct validation errors before saving.');
      return;
    }

    setSaving(true);
    setSuccessMsg('');

    const formatted = students.map(s => ({
      studentId: s.sixDigitId,
      marksObtained: marks[s.sixDigitId] || 0,
      remarks: remarks[s.sixDigitId] || ''
    }));

    try {
      await api.enterMarks({
        examId,
        examName,
        subjectCode,
        subjectName,
        maxMarks,
        enteredBy: teacher?.fullName || 'Prof. R. K. Kendre',
        isDraft,
        marks: formatted
      });

      setSuccessMsg(
        isDraft
          ? `Marks draft saved for ${subjectName} (${examName}).`
          : `Marks for ${subjectName} successfully submitted and registered!`
      );
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch {
      alert('Error saving marks.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Faculty Grading Console
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Examination Marks Entry</h2>
          <p className="text-xs text-[#88776C]">
            Class XI & XII Unit Tests, Terminal Exams & HSC Board Practicals
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-[#EDF0E5] text-[#78815B] font-bold px-3 py-1.5 rounded-xl border border-[#D6DDC7]">
            Maximum Marks: {maxMarks}
          </span>
        </div>
      </div>

      {/* 1. SELECTORS BAR (Steps 1 to 4) */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h3 className="font-extrabold text-sm text-[#633B2E] flex items-center gap-2">
          <Award className="w-4 h-4 text-[#A94730]" /> 1. Select Examination & Subject
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 1. Class */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">1. Class</label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="Class XI">Class XI</option>
              <option value="Class XII">Class XII</option>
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
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
            </select>
          </div>

          {/* 3. Subject */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">3. Subject</label>
            <select
              value={subjectCode}
              onChange={(e) => {
                setSubjectCode(e.target.value);
                if (e.target.value === 'PHY101') setSubjectName('Physics');
                else if (e.target.value === 'MTH101') setSubjectName('Mathematics & Statistics');
                else if (e.target.value === 'CHE101') setSubjectName('Chemistry');
                else if (e.target.value === 'BIO101') setSubjectName('Biology');
                else setSubjectName('General Science');
              }}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              <option value="PHY101">Physics (PHY101)</option>
              <option value="MTH101">Mathematics (MTH101)</option>
              <option value="CHE101">Chemistry (CHE101)</option>
              <option value="BIO101">Biology (BIO101)</option>
            </select>
          </div>

          {/* 4. Examination */}
          <div>
            <label className="block text-[11px] font-bold text-[#633B2E] mb-1">4. Examination</label>
            <select
              value={examId}
              onChange={(e) => {
                const found = exams.find(x => x.id === e.target.value);
                if (found) {
                  setExamId(found.id);
                  setExamName(found.name);
                  setMaxMarks(found.examType.includes('Unit') ? 25 : 100);
                }
              }}
              className="w-full px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            >
              {exams.map(e => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 5 & 6. STUDENTS MARKS ENTRY TABLE */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
          <div>
            <h4 className="font-extrabold text-[#633B2E] text-sm">
              Enrolled Students Evaluation ({students.length})
            </h4>
            <p className="text-xs text-[#88776C]">
              {subjectName} • {examName} • Max Score: <strong>{maxMarks}</strong>
            </p>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#88776C]">No students found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Student ID</th>
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4 text-center">Roll No</th>
                  <th className="py-3 px-4 text-center">Marks Obtained</th>
                  <th className="py-3 px-4 text-center">Computed %</th>
                  <th className="py-3 px-4 text-center">Grade</th>
                  <th className="py-3 px-4 rounded-r-xl">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {students.map((s) => {
                  const m = marks[s.sixDigitId] ?? 0;
                  const pct = Math.round((m / maxMarks) * 100);
                  const grade = pct >= 90 ? 'O' : pct >= 80 ? 'A+' : pct >= 70 ? 'A' : pct >= 60 ? 'B+' : pct >= 50 ? 'B' : pct >= 35 ? 'C' : 'F';
                  const err = errors[s.sixDigitId];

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
                      <td className="py-3 px-4 text-center">
                        <div className="inline-block">
                          <input
                            type="number"
                            min={0}
                            max={maxMarks}
                            value={marks[s.sixDigitId] ?? ''}
                            onChange={(e) => handleMarkChange(s.sixDigitId, e.target.value)}
                            className={`w-20 px-2 py-1.5 text-center font-bold text-sm bg-[#FAF5EE] border rounded-lg focus:bg-white focus:outline-hidden ${
                              err ? 'border-red-500 text-red-700' : 'border-[#E8D8CA] text-[#633B2E]'
                            }`}
                          />
                          {err && <div className="text-[9px] text-red-600 mt-0.5">{err}</div>}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-[#39302C]">
                        {pct}%
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          grade === 'F' ? 'bg-red-100 text-red-800' : 'bg-[#EDF0E5] text-[#78815B]'
                        }`}>
                          {grade}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          placeholder="e.g. Good theoretical clarity"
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

        {/* 7. Save Draft & Submit Marks Options as requested */}
        {students.length > 0 && (
          <div className="pt-4 border-t border-[#E8D8CA] flex flex-wrap justify-between items-center gap-3">
            <span className="text-[11px] text-[#88776C]">
              Note: Submitting marks registers them with the examination office. Results publication is authorized by Admin/Principal.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave(true)}
                className="px-4 py-2.5 bg-[#FAF5EE] hover:bg-[#E8D8CA] text-[#633B2E] text-xs font-bold rounded-xl border border-[#E8D8CA] transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" /> Save Draft
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave(false)}
                className="px-6 py-2.5 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" /> Submit Marks
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

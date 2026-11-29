import React, { useState, useEffect } from 'react';
import {
  Award, PlusCircle, CheckCircle2, Eye, EyeOff, Printer,
  FileText, Calendar, X, AlertCircle
} from 'lucide-react';
import { api } from '../../services/api';
import { Examination, ResultRecord, Student } from '../../types';
import { MarksheetModal } from '../../components/modals/MarksheetModal';

export const AdminExams: React.FC = () => {
  const [exams, setExams] = useState<Examination[]>([]);
  const [results, setResults] = useState<ResultRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>('exam-2');
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Marksheet preview state
  const [previewStudent, setPreviewStudent] = useState<Student | null>(null);
  const [previewResults, setPreviewResults] = useState<ResultRecord[]>([]);

  const [formData, setFormData] = useState<Partial<Examination>>({
    name: '',
    examType: 'Unit Test',
    className: 'Class XII',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    isPublished: true
  });

  const loadData = async () => {
    const exList = await api.getExams();
    setExams(exList);
    if (exList.length > 0 && !selectedExamId) {
      setSelectedExamId(exList[0].id);
    }
    const resList = await api.getExamResults(selectedExamId);
    setResults(resList);
    const sList = await api.getStudents();
    setStudents(sList);
  };

  useEffect(() => {
    loadData();
  }, [selectedExamId]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    try {
      const created = await api.createExam(formData);
      setSuccessMsg(`Examination "${created.name}" created.`);
      setShowAddModal(false);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to create examination.');
    }
  };

  const handleTogglePublish = async (exam: Examination) => {
    await api.togglePublishExam(exam.id, !exam.isPublished);
    setSuccessMsg(`Results for ${exam.name} ${!exam.isPublished ? 'published for students' : 'unpublished'}.`);
    loadData();
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const openMarksheet = (student: Student) => {
    const studentMarks = results.filter(r => r.studentId === student.sixDigitId);
    setPreviewStudent(student);
    setPreviewResults(studentMarks);
  };

  const activeExam = exams.find(e => e.id === selectedExamId) || exams[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Controller of Examinations
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Examinations, Grading & Marksheets</h2>
          <p className="text-xs text-[#88776C]">
            Create exam schedules, review faculty grading submissions, publish official results, and print marksheets.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> Create Examination
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Exam Selector Tabs & Publish Toggle */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {exams.map((ex) => {
            const isSelected = selectedExamId === ex.id;
            return (
              <button
                key={ex.id}
                onClick={() => setSelectedExamId(ex.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#A94730] text-white shadow-xs'
                    : 'bg-[#FAF5EE] text-[#633B2E] hover:bg-[#E8D8CA]'
                }`}
              >
                {ex.name}
              </button>
            );
          })}
        </div>

        {activeExam && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#88776C]">
              Status: <strong className={activeExam.isPublished ? 'text-[#78815B]' : 'text-amber-800'}>
                {activeExam.isPublished ? 'Published to Students' : 'Draft (Unpublished)'}
              </strong>
            </span>
            <button
              onClick={() => handleTogglePublish(activeExam)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeExam.isPublished
                  ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
                  : 'bg-[#78815B] hover:bg-[#616949] text-white shadow-xs'
              }`}
            >
              {activeExam.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {activeExam.isPublished ? 'Unpublish Results' : 'Publish Results to Portal'}
            </button>
          </div>
        )}
      </div>

      {/* Submitted Marks Registry */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
          <div>
            <h4 className="font-extrabold text-[#633B2E] text-sm">
              Faculty Submissions for {activeExam?.name || 'Exam'}
            </h4>
            <p className="text-xs text-[#88776C]">Click "Print Marksheet" to generate the official state board marksheet slip for any student.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase text-[11px]">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Student ID</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class & Stream</th>
                <th className="py-3 px-4 text-center">Marks Logged</th>
                <th className="py-3 px-4 text-center">Evaluation</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Official Marksheet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {students.map((s) => {
                const sResults = results.filter(r => r.studentId === s.sixDigitId);
                const hasMarks = sResults.length > 0;
                const totalObt = sResults.reduce((a, b) => a + b.marksObtained, 0);
                const totalMax = sResults.reduce((a, b) => a + b.maxMarks, 0);
                const pct = totalMax > 0 ? Math.round((totalObt / totalMax) * 100) : 0;

                return (
                  <tr key={s.sixDigitId} className="hover:bg-[#FAF5EE]/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-[#A94730]">{s.sixDigitId}</td>
                    <td className="py-3 px-4 font-bold text-[#39302C]">{s.fullName}</td>
                    <td className="py-3 px-4 text-[#88776C]">{s.className} - {s.stream}</td>
                    <td className="py-3 px-4 text-center">
                      {hasMarks ? (
                        <span className="font-bold text-[#633B2E]">
                          {sResults.length} Subjects ({totalObt} / {totalMax})
                        </span>
                      ) : (
                        <span className="text-[#88776C] italic">Pending Entry</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {hasMarks ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF0E5] text-[#78815B]">
                          {pct}% • Distinction
                        </span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {hasMarks ? (
                        <button
                          onClick={() => openMarksheet(s)}
                          className="px-3 py-1 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] font-bold rounded-lg border border-[#E8D8CA] transition inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" /> Print Marksheet
                        </button>
                      ) : (
                        <span className="text-[#88776C] text-[11px]">Marks pending</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Exam Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Create New Examination</h3>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Exam Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Second Unit Test (2026)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Exam Type</label>
                  <select
                    value={formData.examType}
                    onChange={(e) => setFormData({ ...formData, examType: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Unit Test">Unit Test (घटक चाचणी)</option>
                    <option value="Terminal Examination">Terminal Exam (सत्र परीक्षा)</option>
                    <option value="Annual Examination">Annual Exam (वार्षिक परीक्षा)</option>
                    <option value="Practical Examination">Practical Exam (प्रात्यक्षिक)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Class</label>
                  <select
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Class XI">Class XI</option>
                    <option value="Class XII">Class XII</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">End Date</label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E8D8CA] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-white text-[#633B2E] border border-[#E8D8CA] rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-xl shadow-xs"
                >
                  Create Examination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Marksheet Modal Preview */}
      <MarksheetModal
        isOpen={Boolean(previewStudent)}
        onClose={() => setPreviewStudent(null)}
        student={previewStudent}
        examName={activeExam?.name || 'Examination'}
        results={previewResults}
      />
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Award, Printer, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { ResultRecord, Examination, Student } from '../../types';
import { MarksheetModal } from '../../components/modals/MarksheetModal';

export const StudentResults: React.FC = () => {
  const { profile } = useAuth();
  const student = profile as Student | null;

  const [results, setResults] = useState<ResultRecord[]>([]);
  const [exams, setExams] = useState<Examination[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>('exam-2');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (student) {
      api.getStudentResults(student.sixDigitId).then(setResults);
      api.getExams().then(list => {
        const published = list.filter(e => e.isPublished);
        setExams(published);
        if (published.length > 0) {
          setSelectedExamId(published[0].id);
        }
      });
    }
  }, [student]);

  const activeExam = exams.find(e => e.id === selectedExamId) || exams[0];
  const examResults = results.filter(r => r.examId === selectedExamId);

  const totalObtained = examResults.reduce((sum, r) => sum + r.marksObtained, 0);
  const totalMax = examResults.reduce((sum, r) => sum + r.maxMarks, 0);
  const percentage = totalMax > 0 ? Math.round((totalObtained / totalMax) * 1000) / 10 : 0;
  const isPassed = examResults.length > 0 && !examResults.some(r => (r.marksObtained / r.maxMarks) < 0.35);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Examination Evaluation
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Examinations & Marksheets</h2>
          <p className="text-xs text-[#88776C]">
            Maharashtra State Board HSC Curriculum • Class XII Science
          </p>
        </div>

        {examResults.length > 0 && (
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Official Marksheet
          </button>
        )}
      </div>

      {/* Exam Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl border border-[#E8D8CA] shadow-xs">
        {exams.map((exam) => {
          const isSelected = selectedExamId === exam.id;
          return (
            <button
              key={exam.id}
              onClick={() => setSelectedExamId(exam.id)}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold transition text-center cursor-pointer ${
                isSelected
                  ? 'bg-[#A94730] text-white shadow-xs'
                  : 'text-[#633B2E] hover:bg-[#FAF5EE]'
              }`}
            >
              {exam.name}
            </button>
          );
        })}
      </div>

      {/* Performance Summary Banner */}
      {examResults.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs text-center">
            <span className="text-xs text-[#88776C] font-semibold uppercase">Total Marks</span>
            <div className="text-xl sm:text-2xl font-black text-[#633B2E] mt-1">
              {totalObtained} <span className="text-xs text-[#88776C]">/ {totalMax}</span>
            </div>
            <span className="text-[10px] text-[#88776C]">Cumulative marks</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs text-center">
            <span className="text-xs text-[#88776C] font-semibold uppercase">Percentage</span>
            <div className="text-xl sm:text-2xl font-black text-[#A94730] mt-1">
              {percentage}%
            </div>
            <span className="text-[10px] text-[#78815B] font-semibold">Distinction Class</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs text-center">
            <span className="text-xs text-[#88776C] font-semibold uppercase">Result Status</span>
            <div className={`text-xl sm:text-2xl font-black mt-1 ${isPassed ? 'text-[#78815B]' : 'text-red-700'}`}>
              {isPassed ? 'PASSED' : 'FAIL'}
            </div>
            <span className="text-[10px] text-[#78815B] font-semibold">उत्तीर्ण</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs text-center">
            <span className="text-xs text-[#88776C] font-semibold uppercase">Overall Grade</span>
            <div className="text-xl sm:text-2xl font-black text-[#633B2E] mt-1">
              A+
            </div>
            <span className="text-[10px] text-[#88776C]">MSBSHSE Standard</span>
          </div>
        </div>
      )}

      {/* Marks Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-extrabold text-[#633B2E] text-base">
              {activeExam?.name || 'Examination Marks'}
            </h3>
            <p className="text-xs text-[#88776C]">Subject-wise breakdown with internal & theory grading</p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[#EDF0E5] text-[#78815B] font-bold border border-[#D6DDC7]">
            Published Result
          </span>
        </div>

        {examResults.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#88776C]">
            Results for this examination have not been published yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Code</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4 text-center">Max Marks</th>
                  <th className="py-3 px-4 text-center">Obtained</th>
                  <th className="py-3 px-4 text-center">Grade</th>
                  <th className="py-3 px-4 text-center">Evaluator</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {examResults.map((r, i) => (
                  <tr key={i} className="hover:bg-[#FAF5EE]/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-[#A94730]">{r.subjectCode}</td>
                    <td className="py-3 px-4 font-semibold text-[#39302C]">{r.subjectName}</td>
                    <td className="py-3 px-4 text-center text-[#88776C]">{r.maxMarks}</td>
                    <td className="py-3 px-4 text-center font-bold text-sm text-[#633B2E]">
                      {r.marksObtained}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-md bg-[#EDF0E5] text-[#78815B] font-bold">
                        {r.grade}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-[#88776C]">{r.enteredBy}</td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-[10px] font-bold text-[#78815B] bg-[#EDF0E5] px-2 py-0.5 rounded-md">
                        {r.marksObtained >= r.maxMarks * 0.35 ? 'Pass' : 'Fail'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Marksheet Modal */}
      <MarksheetModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        student={student}
        examName={activeExam?.name || 'Examination'}
        results={examResults}
      />
    </div>
  );
};

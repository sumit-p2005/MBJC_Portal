import React from 'react';
import { X, Printer, Award, CheckCircle } from 'lucide-react';
import { ResultRecord, Student } from '../../types';

interface MarksheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  examName: string;
  results: ResultRecord[];
}

export const MarksheetModal: React.FC<MarksheetModalProps> = ({
  isOpen,
  onClose,
  student,
  examName,
  results
}) => {
  if (!isOpen || !student || !results.length) return null;

  const totalObtained = results.reduce((sum, r) => sum + r.marksObtained, 0);
  const totalMax = results.reduce((sum, r) => sum + r.maxMarks, 0);
  const percentage = totalMax > 0 ? Math.round((totalObtained / totalMax) * 1000) / 10 : 0;
  const isPassed = !results.some(r => (r.marksObtained / r.maxMarks) < 0.35);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in no-print">
      <div className="bg-white border border-[#E8D8CA] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top bar */}
        <div className="bg-[#FAF5EE] px-6 py-3 border-b border-[#E8D8CA] flex items-center justify-between no-print">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A94730] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#A94730]" /> Official Academic Marksheet
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Marksheet
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#88776C] hover:text-[#39302C] hover:bg-[#E8D8CA]/40 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div id="printable-marksheet" className="p-8 text-[#39302C] overflow-y-auto space-y-6 bg-white font-sans">
          {/* Header */}
          <div className="border-b-2 border-[#853A2B] pb-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-1">
              <img src="/assets/mbjc-logo.png" alt="MBJC Official Logo" className="w-14 h-14 rounded-full object-contain border border-[#DCA58B] p-0.5" />
              <div>
                <p className="text-xs text-[#88776C] font-semibold tracking-wide">
                  MAHATMA BASWESHWAR SHIKSHAN SANSTHA
                </p>
                <h2 className="text-xl font-black text-[#633B2E] tracking-tight leading-tight">
                  MAHATMA BASWESHWAR JUNIOR COLLEGE
                </h2>
                <p className="text-xs text-[#39302C] font-medium">
                  Devnandra, Taluka Pathri, Dist. Parbhani, Maharashtra - 431506
                </p>
                <p className="text-[11px] text-[#88776C]">
                  Maharashtra State Board of Secondary & Higher Secondary Education (HSC)
                </p>
              </div>
            </div>
            <div className="inline-block mt-2 px-3 py-1 rounded-md bg-[#FAF5EE] border border-[#E8D8CA] text-xs font-bold text-[#A94730] uppercase">
              STATEMENT OF MARKS • {examName} • ACADEMIC YEAR 2026–2027
            </div>
          </div>

          {/* Student Identification */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF5EE] p-3 rounded-xl border border-[#E8D8CA] text-xs">
            <div>
              <span className="text-[#88776C] block text-[10px]">Student Name</span>
              <span className="font-bold text-[#633B2E] text-sm uppercase">{student.fullName}</span>
            </div>
            <div>
              <span className="text-[#88776C] block text-[10px]">Student ID / Roll No</span>
              <span className="font-bold text-[#39302C] font-mono">{student.sixDigitId} / {student.rollNumber}</span>
            </div>
            <div>
              <span className="text-[#88776C] block text-[10px]">Class & Stream</span>
              <span className="font-bold text-[#39302C]">{student.className} - {student.stream}</span>
            </div>
            <div>
              <span className="text-[#88776C] block text-[10px]">Division</span>
              <span className="font-bold text-[#39302C]">Div {student.division}</span>
            </div>
          </div>

          {/* Marks Table */}
          <table className="w-full text-xs border border-[#E8D8CA] rounded-xl overflow-hidden">
            <thead className="bg-[#FAF5EE] text-[#633B2E]">
              <tr>
                <th className="py-2.5 px-3 text-left border-b border-[#E8D8CA]">Sub Code</th>
                <th className="py-2.5 px-3 text-left border-b border-[#E8D8CA]">Subject Name</th>
                <th className="py-2.5 px-3 text-center border-b border-[#E8D8CA]">Max Marks</th>
                <th className="py-2.5 px-3 text-center border-b border-[#E8D8CA]">Marks Obtained</th>
                <th className="py-2.5 px-3 text-center border-b border-[#E8D8CA]">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {results.map((r, i) => (
                <tr key={i} className={i % 2 === 1 ? 'bg-[#FCF9F5]' : 'bg-white'}>
                  <td className="py-2 px-3 font-mono text-[#88776C]">{r.subjectCode}</td>
                  <td className="py-2 px-3 font-medium text-[#39302C]">{r.subjectName}</td>
                  <td className="py-2 px-3 text-center text-[#88776C]">{r.maxMarks}</td>
                  <td className="py-2 px-3 text-center font-bold text-[#633B2E]">{r.marksObtained}</td>
                  <td className="py-2 px-3 text-center font-bold">
                    <span className="px-2 py-0.5 rounded-md bg-[#EDF0E5] text-[#78815B]">
                      {r.grade}
                    </span>
                  </td>
                </tr>
              ))}
              <tr className="bg-[#FAF5EE] font-bold border-t-2 border-[#E8D8CA]">
                <td colSpan={2} className="py-2.5 px-3 text-right text-[#633B2E]">GRAND TOTAL:</td>
                <td className="py-2.5 px-3 text-center text-[#633B2E]">{totalMax}</td>
                <td className="py-2.5 px-3 text-center text-[#A94730] text-sm">{totalObtained}</td>
                <td className="py-2.5 px-3 text-center text-[#78815B]">
                  {percentage >= 75 ? 'Distinction' : 'First Class'}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Performance Summary */}
          <div className="grid grid-cols-3 gap-3 p-3 bg-[#FAF5EE] rounded-xl border border-[#E8D8CA] text-center text-xs">
            <div>
              <span className="text-[#88776C] block text-[11px]">Percentage</span>
              <span className="text-lg font-black text-[#A94730]">{percentage}%</span>
            </div>
            <div>
              <span className="text-[#88776C] block text-[11px]">Result Status</span>
              <span className={`text-base font-bold ${isPassed ? 'text-[#78815B]' : 'text-red-700'}`}>
                {isPassed ? 'PASSED (उत्तीर्ण)' : 'FAIL'}
              </span>
            </div>
            <div>
              <span className="text-[#88776C] block text-[11px]">Academic Rank / Evaluation</span>
              <span className="text-sm font-bold text-[#633B2E]">First Division</span>
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-8 flex justify-between items-end text-xs">
            <div className="text-center">
              <div className="w-28 h-8 border-b border-dashed border-[#88776C] mx-auto mb-1"></div>
              <span className="text-[#88776C] text-[11px]">Class Teacher Signature</span>
            </div>
            <div className="text-center">
              <div className="w-28 h-8 border-b border-dashed border-[#88776C] mx-auto mb-1"></div>
              <span className="text-[#88776C] text-[11px]">Exam In-Charge</span>
            </div>
            <div className="text-center">
              <div className="w-32 h-8 border-b border-dashed border-[#88776C] mx-auto mb-1 flex items-center justify-center text-[10px] text-[#633B2E] font-serif italic">
                Dr. S. B. Patil
              </div>
              <span className="font-bold text-[#633B2E] text-[11px] block">Principal</span>
              <span className="text-[10px] text-[#88776C]">MBJC, Devnandra</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

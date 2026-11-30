import React from 'react';
import { X, Printer, KeyRound, CheckCircle2 } from 'lucide-react';
import { Student } from '../../types';

interface CredentialSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  initialPassword?: string;
}

export const CredentialSlipModal: React.FC<CredentialSlipModalProps> = ({
  isOpen,
  onClose,
  student,
  initialPassword = 'Student@123'
}) => {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in no-print">
      <div className="bg-white border border-[#E8D8CA] rounded-2xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col">
        {/* Top actions */}
        <div className="bg-[#FAF5EE] px-5 py-3 border-b border-[#E8D8CA] flex items-center justify-between no-print">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A94730] flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-[#A94730]" /> Student Login Credential Slip
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Slip
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#88776C] hover:text-[#39302C] hover:bg-[#E8D8CA]/40 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Slip */}
        <div className="p-6 text-[#39302C] space-y-4 bg-white font-sans">
          <div className="text-center border-b border-[#E8D8CA] pb-3">
            <img src="/assets/mbjc-logo.png" alt="MBJC Official Logo" className="w-10 h-10 rounded-full mx-auto mb-1 object-contain border border-[#DCA58B] p-0.5" />
            <h3 className="font-bold text-sm text-[#633B2E]">MAHATMA BASWESHWAR JUNIOR COLLEGE</h3>
            <p className="text-[11px] text-[#88776C]">Devnandra, Tq. Pathri, Dist. Parbhani, Maharashtra</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-[#FAF5EE] text-[10px] font-bold text-[#A94730] uppercase">
              Official Student Portal Credentials
            </span>
          </div>

          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl p-4 space-y-2.5 text-xs">
            <div>
              <span className="text-[#88776C] block text-[10px]">Student Name:</span>
              <strong className="text-sm text-[#633B2E] uppercase">{student.fullName}</strong>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[#88776C] block text-[10px]">Class & Stream:</span>
                <strong className="text-[#39302C]">{student.className} ({student.stream})</strong>
              </div>
              <div>
                <span className="text-[#88776C] block text-[10px]">Division / Roll No:</span>
                <strong className="text-[#39302C]">Div {student.division} - #{student.rollNumber}</strong>
              </div>
            </div>
          </div>

          {/* Credentials Box */}
          <div className="p-4 bg-[#EDF0E5] border-2 border-[#78815B] rounded-xl text-center space-y-2">
            <div>
              <span className="text-[11px] font-bold text-[#78815B] uppercase tracking-wider block">
                Assigned 6-Digit Institutional ID
              </span>
              <div className="font-mono text-2xl font-black text-[#633B2E] tracking-widest mt-0.5">
                {student.sixDigitId}
              </div>
            </div>
            <div className="border-t border-[#D6DDC7] pt-2">
              <span className="text-[11px] text-[#88776C] block">Temporary Initial Password:</span>
              <code className="text-sm font-bold text-[#A94730] px-2 py-0.5 bg-white rounded-md border border-[#D6DDC7] inline-block mt-0.5">
                {initialPassword}
              </code>
            </div>
          </div>

          <div className="text-[11px] text-[#88776C] space-y-1 bg-[#FAF5EE] p-3 rounded-xl border border-[#E8D8CA]">
            <p className="font-semibold text-[#633B2E] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#78815B]" /> Login Instructions:
            </p>
            <p>1. Open MBJC Portal and select the <strong>Student</strong> role.</p>
            <p>2. Enter your 6-digit ID and initial password shown above.</p>
            <p>3. You will be prompted to set your new private password upon first sign-in.</p>
          </div>

          <div className="pt-2 text-right text-[10px] text-[#88776C]">
            Issued by: Principal Office, MBJC Devnandra
          </div>
        </div>
      </div>
    </div>
  );
};

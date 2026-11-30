import React from 'react';
import { X, Printer, CheckCircle, Building } from 'lucide-react';
import { FeeTransaction, Student } from '../../types';

interface FeeReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: FeeTransaction | null;
  student: Student | { fullName: string; sixDigitId: string; className: string; stream: string; rollNumber: string } | null;
  totalFees?: number;
  paidSoFar?: number;
}

export const FeeReceiptModal: React.FC<FeeReceiptModalProps> = ({
  isOpen,
  onClose,
  transaction,
  student,
  totalFees = 14500,
  paidSoFar = 9500
}) => {
  if (!isOpen || !transaction || !student) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in no-print">
      <div className="bg-white border border-[#E8D8CA] rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Actions */}
        <div className="bg-[#FAF5EE] px-6 py-3 border-b border-[#E8D8CA] flex items-center justify-between no-print">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A94730] flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-[#78815B]" /> Official Fee Receipt Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Receipt
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#88776C] hover:text-[#39302C] hover:bg-[#E8D8CA]/40 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper */}
        <div id="printable-receipt" className="p-8 text-[#39302C] overflow-y-auto space-y-6 bg-white font-sans">
          {/* Letterhead */}
          <div className="border-b-2 border-[#A94730] pb-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-1">
              <img src="/assets/mbjc-logo.png" alt="MBJC Official Logo" className="w-12 h-12 rounded-full object-contain border border-[#DCA58B] p-0.5" />
              <div>
                <p className="text-xs text-[#88776C] font-semibold tracking-wide">
                  MAHATMA BASWESHWAR SHIKSHAN SANSTHA
                </p>
                <h2 className="text-xl font-black text-[#633B2E] tracking-tight leading-tight">
                  MAHATMA BASWESHWAR JUNIOR COLLEGE
                </h2>
                <p className="text-xs text-[#39302C] font-medium">
                  At Post Devnandra, Taluka Pathri, District Parbhani, Maharashtra - 431506
                </p>
                <p className="text-[11px] text-[#88776C]">
                  Affiliated to Maharashtra State Board of Secondary & Higher Secondary Education (HSC)
                </p>
              </div>
            </div>
            <div className="inline-block mt-2 px-3 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA] text-xs font-bold text-[#A94730]">
              ACADEMIC FEE ACKNOWLEDGEMENT RECEIPT (2026–2027)
            </div>
          </div>

          {/* Receipt Info Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-[#FAF5EE] p-3.5 rounded-xl border border-[#E8D8CA]">
            <div>
              <p><span className="text-[#88776C]">Receipt No:</span> <strong className="font-mono text-[#633B2E]">{transaction.receiptNo}</strong></p>
              <p className="mt-1"><span className="text-[#88776C]">Date:</span> <strong className="text-[#39302C]">{transaction.date}</strong></p>
              <p className="mt-1"><span className="text-[#88776C]">Transaction ID:</span> <span className="font-mono text-[11px] text-[#88776C]">{transaction.transactionId}</span></p>
            </div>
            <div>
              <p><span className="text-[#88776C]">Student ID:</span> <strong className="font-mono text-[#A94730]">{student.sixDigitId}</strong></p>
              <p className="mt-1"><span className="text-[#88776C]">Class & Stream:</span> <strong className="text-[#39302C]">{student.className} ({student.stream})</strong></p>
              <p className="mt-1"><span className="text-[#88776C]">Roll Number:</span> <strong className="text-[#39302C]">{student.rollNumber}</strong></p>
            </div>
          </div>

          {/* Student Name */}
          <div className="border border-[#E8D8CA] rounded-xl p-3 text-xs">
            <span className="text-[#88776C] block text-[11px]">Received with thanks from:</span>
            <span className="text-sm font-bold text-[#633B2E] uppercase">{student.fullName}</span>
          </div>

          {/* Payment Particulars Table */}
          <table className="w-full text-xs border border-[#E8D8CA] rounded-xl overflow-hidden">
            <thead className="bg-[#FAF5EE] text-[#633B2E]">
              <tr>
                <th className="py-2 px-3 text-left border-b border-[#E8D8CA]">Particulars / Purpose</th>
                <th className="py-2 px-3 text-left border-b border-[#E8D8CA]">Mode</th>
                <th className="py-2 px-3 text-right border-b border-[#E8D8CA]">Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              <tr>
                <td className="py-2 px-3">
                  <span className="font-medium text-[#39302C] block">
                    Installment #{transaction.installmentNo} - Tuition, Term & Laboratory Fees
                  </span>
                  <span className="text-[11px] text-[#88776C]">{transaction.remarks || 'College academic session'}</span>
                </td>
                <td className="py-2 px-3 text-[#39302C]">{transaction.paymentMode}</td>
                <td className="py-2 px-3 text-right font-bold text-[#633B2E]">
                  ₹{transaction.amount.toLocaleString('en-IN')}.00
                </td>
              </tr>
              <tr className="bg-[#FAF5EE] font-bold">
                <td colSpan={2} className="py-2 px-3 text-right text-[#633B2E]">
                  Total Amount Paid:
                </td>
                <td className="py-2 px-3 text-right text-[#A94730] text-sm">
                  ₹{transaction.amount.toLocaleString('en-IN')}.00
                </td>
              </tr>
            </tbody>
          </table>

          {/* Balance summary */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs p-3 bg-[#EDF0E5] rounded-xl border border-[#D6DDC7]">
            <div>
              <span className="text-[11px] text-[#78815B] block">Total Annual Fee</span>
              <span className="font-bold text-[#39302C]">₹{totalFees.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#78815B] block">Paid So Far</span>
              <span className="font-bold text-[#78815B]">₹{paidSoFar.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#78815B] block">Balance Due</span>
              <span className="font-bold text-[#853A2B]">₹{Math.max(0, totalFees - paidSoFar).toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-6 flex justify-between items-end text-xs">
            <div className="text-center">
              <div className="w-24 h-8 border-b border-dashed border-[#88776C] mx-auto mb-1 flex items-center justify-center text-[10px] text-[#88776C]">
                [Seal]
              </div>
              <span className="text-[#88776C] text-[11px]">Cashier / Accounts</span>
            </div>
            <div className="text-center">
              <div className="w-32 h-8 border-b border-dashed border-[#88776C] mx-auto mb-1 flex items-center justify-center text-[10px] text-[#633B2E] font-serif italic">
                Dr. S. B. Patil
              </div>
              <span className="font-bold text-[#633B2E] text-[11px] block">Principal / In-Charge</span>
              <span className="text-[10px] text-[#88776C]">MBJC, Devnandra</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

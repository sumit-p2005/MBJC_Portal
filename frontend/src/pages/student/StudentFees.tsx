import React, { useState, useEffect } from 'react';
import { CreditCard, Printer, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { FeeRecord, FeeTransaction, Student } from '../../types';
import { FeeReceiptModal } from '../../components/modals/FeeReceiptModal';

export const StudentFees: React.FC = () => {
  const { profile } = useAuth();
  const student = profile as Student | null;

  const [fees, setFees] = useState<FeeRecord | null>(null);
  const [selectedTxn, setSelectedTxn] = useState<FeeTransaction | null>(null);

  useEffect(() => {
    if (student) {
      api.getStudentFees(student.sixDigitId).then(setFees);
    }
  }, [student]);

  const total = fees?.totalFees || 14500;
  const concession = fees?.concessionAmount || 1000;
  const paid = fees?.paidAmount || 9500;
  const remaining = Math.max(0, (total - concession) - paid);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Accounts Department
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Fee Details & Payment History</h2>
          <p className="text-xs text-[#88776C]">
            Junior College Academic Session 2026–2027 • Cash Counter & Bank Transfer
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#633B2E] font-medium">
          Fee Status: <strong className={remaining === 0 ? 'text-[#78815B]' : 'text-[#853A2B]'}>{remaining === 0 ? 'Fully Paid' : 'Installment Due'}</strong>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#88776C] font-semibold uppercase">Total Annual Fee</span>
          <div className="text-2xl font-black text-[#39302C] mt-1">
            ₹{total.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-[#88776C]">Class XII Science</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#78815B] font-semibold uppercase">Fee Concession</span>
          <div className="text-2xl font-black text-[#78815B] mt-1">
            ₹{concession.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-[#78815B]">Merit scholarship</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#78815B] font-semibold uppercase">Amount Paid</span>
          <div className="text-2xl font-black text-[#78815B] mt-1">
            ₹{paid.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-[#78815B]">Receipts issued</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#853A2B] font-semibold uppercase">Balance Due</span>
          <div className="text-2xl font-black text-[#853A2B] mt-1">
            ₹{remaining.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-[#853A2B]">Due by Dec 20, 2026</span>
        </div>
      </div>

      {/* Notice regarding offline fees as requested */}
      <div className="bg-[#FAF5EE] border border-[#E8D8CA] p-4 rounded-2xl flex items-start space-x-3 text-xs text-[#39302C]">
        <div className="p-1 rounded-lg bg-[#A94730] text-white shrink-0 mt-0.5">
          <AlertCircle className="w-4 h-4" />
        </div>
        <div>
          <strong className="text-[#633B2E] block">Offline Campus Payment Policy:</strong>
          <span>
            Fee payments are collected in person at the College Accounts Office via Cash, Cheque, or direct RTGS/NEFT Bank Transfer. Online payments through third-party gateways are strictly disabled. The office staff immediately enters and updates your payment receipt in the MBJC portal.
          </span>
        </div>
      </div>

      {/* Payment Transactions & Receipts Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div>
          <h3 className="font-extrabold text-[#633B2E] text-base">Payment Receipt History</h3>
          <p className="text-xs text-[#88776C]">Click "Print Receipt" on any payment transaction to download or print your official voucher.</p>
        </div>

        {(!fees?.transactions || fees.transactions.length === 0) ? (
          <div className="p-8 text-center text-xs text-[#88776C]">
            No payment transactions recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Receipt No</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-center">Installment</th>
                  <th className="py-3 px-4 text-center">Mode</th>
                  <th className="py-3 px-4">Particulars</th>
                  <th className="py-3 px-4 text-right">Amount (₹)</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D8CA]">
                {fees.transactions.map((txn, i) => (
                  <tr key={i} className="hover:bg-[#FAF5EE]/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-[#A94730]">{txn.receiptNo}</td>
                    <td className="py-3 px-4 text-[#39302C]">{txn.date}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA] font-bold text-[#633B2E]">
                        Installment #{txn.installmentNo}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-[#39302C]">{txn.paymentMode}</td>
                    <td className="py-3 px-4 text-[#88776C] max-w-[200px] truncate">{txn.remarks}</td>
                    <td className="py-3 px-4 text-right font-black text-sm text-[#78815B]">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedTxn(txn)}
                        className="px-3 py-1.5 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] font-bold rounded-lg border border-[#E8D8CA] transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Fee Receipt Modal */}
      <FeeReceiptModal
        isOpen={Boolean(selectedTxn)}
        onClose={() => setSelectedTxn(null)}
        transaction={selectedTxn}
        student={student}
        totalFees={fees?.totalFees}
        paidSoFar={fees?.paidAmount}
      />
    </div>
  );
};

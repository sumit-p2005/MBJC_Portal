import React, { useState, useEffect } from 'react';
import {
  CreditCard, PlusCircle, Search, Printer, CheckCircle2,
  AlertCircle, DollarSign, X, FileText
} from 'lucide-react';
import { api } from '../../services/api';
import { FeeRecord, FeeTransaction, Student } from '../../types';
import { FeeReceiptModal } from '../../components/modals/FeeReceiptModal';

export const AdminFees: React.FC = () => {
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedReceiptTxn, setSelectedReceiptTxn] = useState<FeeTransaction | null>(null);
  const [receiptStudent, setReceiptStudent] = useState<any>(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Payment form state
  const [paymentData, setPaymentData] = useState({
    studentId: '125001',
    amount: 4000,
    paymentMode: 'Cash',
    installmentNo: 3,
    remarks: 'Final Term Tuition & Lab Clearance',
    collectedBy: 'Principal Office'
  });

  const loadData = async () => {
    const list = await api.getFees();
    setFees(list);
    const sList = await api.getStudents();
    setStudents(sList);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentData.amount <= 0) {
      alert('Payment amount must be greater than zero.');
      return;
    }

    try {
      const res = await api.recordFeePayment(paymentData);
      setSuccessMsg(`Payment of ₹${paymentData.amount.toLocaleString('en-IN')} recorded for Student ID ${paymentData.studentId}. Receipt generated.`);
      setShowPaymentModal(false);

      // Open receipt immediately for printing
      const st = students.find(s => s.sixDigitId === paymentData.studentId);
      setReceiptStudent(st || { fullName: 'Student', sixDigitId: paymentData.studentId, className: 'Class XII', stream: 'Science', rollNumber: '12101' });
      setSelectedReceiptTxn(res.transaction);

      loadData();
    } catch {
      alert('Failed to record payment.');
    }
  };

  const handleViewReceipt = (fee: FeeRecord, txn: FeeTransaction) => {
    const st = students.find(s => s.sixDigitId === fee.studentId);
    setReceiptStudent(st || { fullName: fee.studentName, sixDigitId: fee.studentId, className: fee.className, stream: fee.stream, rollNumber: '12101' });
    setSelectedReceiptTxn(txn);
  };

  const filtered = fees.filter(f =>
    f.studentName.toLowerCase().includes(search.toLowerCase()) ||
    f.studentId.includes(search) ||
    f.className.toLowerCase().includes(search.toLowerCase())
  );

  const totalCollected = fees.reduce((sum, f) => sum + f.paidAmount, 0);
  const totalPending = fees.reduce((sum, f) => sum + f.remainingFees, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Bursar & Accounts Office
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Fee Collection & Voucher Receipts</h2>
          <p className="text-xs text-[#88776C]">
            Manual in-person collection register, installment tracking, and printable official receipts.
          </p>
        </div>

        <button
          onClick={() => setShowPaymentModal(true)}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <CreditCard className="w-4 h-4" /> Record New Payment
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#78815B] font-bold uppercase">Total Collected</span>
          <div className="text-2xl font-black text-[#78815B] mt-1">
            ₹{totalCollected.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-[#88776C]">Deposited in college account</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#853A2B] font-bold uppercase">Total Outstanding</span>
          <div className="text-2xl font-black text-[#853A2B] mt-1">
            ₹{totalPending.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-[#88776C]">Across enrolled students</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs">
          <span className="text-xs text-[#633B2E] font-bold uppercase">Standard Fee Structure</span>
          <div className="text-xs text-[#39302C] mt-2 space-y-1">
            <div className="flex justify-between">
              <span>Class XII Science:</span> <strong>₹14,500 / year</strong>
            </div>
            <div className="flex justify-between">
              <span>Class XII Commerce:</span> <strong>₹11,500 / year</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Student Fee Register */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#E8D8CA] pb-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#88776C] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student fee ledger by name or ID..."
              className="w-full pl-9 pr-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden"
            />
          </div>

          <span className="text-xs text-[#88776C]">
            Showing {filtered.length} Student Ledgers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase text-[11px]">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Student ID</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class & Stream</th>
                <th className="py-3 px-4 text-right">Total Fee</th>
                <th className="py-3 px-4 text-right">Paid</th>
                <th className="py-3 px-4 text-right">Balance</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Receipts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {filtered.map((f) => (
                <tr key={f.studentId} className="hover:bg-[#FAF5EE]/40 transition">
                  <td className="py-3 px-4 font-mono font-bold text-[#A94730]">{f.studentId}</td>
                  <td className="py-3 px-4 font-bold text-[#39302C]">{f.studentName}</td>
                  <td className="py-3 px-4 text-[#88776C]">{f.className} - {f.stream}</td>
                  <td className="py-3 px-4 text-right font-medium">₹{f.totalFees.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-right font-bold text-[#78815B]">
                    ₹{f.paidAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-[#853A2B]">
                    ₹{f.remainingFees.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      f.remainingFees === 0 ? 'bg-[#EDF0E5] text-[#78815B]' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {f.remainingFees === 0 ? 'Fully Paid' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {f.transactions && f.transactions.length > 0 ? (
                      <button
                        onClick={() => handleViewReceipt(f, f.transactions[0])}
                        className="px-2.5 py-1 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] font-bold rounded-lg border border-[#E8D8CA] transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> Latest Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setPaymentData(prev => ({ ...prev, studentId: f.studentId }));
                          setShowPaymentModal(true);
                        }}
                        className="px-2.5 py-1 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-lg transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        Record Payment
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Record Offline Fee Payment</h3>
              <button onClick={() => setShowPaymentModal(false)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-3">
              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Student</label>
                <select
                  value={paymentData.studentId}
                  onChange={(e) => setPaymentData({ ...paymentData, studentId: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                >
                  {students.map(s => (
                    <option key={s.sixDigitId} value={s.sixDigitId}>
                      {s.fullName} ({s.sixDigitId} • {s.className} {s.stream})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Amount Paid (₹)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData({ ...paymentData, amount: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold text-[#A94730] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Payment Mode</label>
                  <select
                    value={paymentData.paymentMode}
                    onChange={(e) => setPaymentData({ ...paymentData, paymentMode: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Cash">Cash at Counter</option>
                    <option value="Bank Transfer">Bank Transfer (NEFT/RTGS)</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Demand Draft">Demand Draft (DD)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Installment Number</label>
                  <input
                    type="number"
                    min={1}
                    max={4}
                    value={paymentData.installmentNo}
                    onChange={(e) => setPaymentData({ ...paymentData, installmentNo: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Collected By</label>
                  <input
                    type="text"
                    value={paymentData.collectedBy}
                    onChange={(e) => setPaymentData({ ...paymentData, collectedBy: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Particulars / Remarks</label>
                <input
                  type="text"
                  placeholder="e.g. Tuition fee second installment"
                  value={paymentData.remarks}
                  onChange={(e) => setPaymentData({ ...paymentData, remarks: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-[#E8D8CA] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 bg-white text-[#633B2E] border border-[#E8D8CA] rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-xl shadow-xs"
                >
                  Record & Issue Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fee Receipt Modal Preview */}
      <FeeReceiptModal
        isOpen={Boolean(selectedReceiptTxn)}
        onClose={() => setSelectedReceiptTxn(null)}
        transaction={selectedReceiptTxn}
        student={receiptStudent}
      />
    </div>
  );
};

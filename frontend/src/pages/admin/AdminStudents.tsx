import React, { useState, useEffect } from 'react';
import {
  Users, UserPlus, Search, Filter, Edit, Trash2, KeyRound,
  Printer, CheckCircle2, X, AlertCircle, FileSpreadsheet, Lock
} from 'lucide-react';
import { api } from '../../services/api';
import { Student } from '../../types';
import { CredentialSlipModal } from '../../components/modals/CredentialSlipModal';

export const AdminStudents: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStream, setSelectedStream] = useState('All');

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [slipStudent, setSlipStudent] = useState<Student | null>(null);
  const [initialPassword, setInitialPassword] = useState('Student@123');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // New Student Form state
  const [formData, setFormData] = useState({
    sixDigitId: '125006',
    fullName: '',
    fatherName: '',
    motherName: '',
    dateOfBirth: '2008-05-15',
    gender: 'Male' as 'Male' | 'Female',
    mobile: '+91 ',
    address: 'At Post Devnandra, Taluka Pathri, Dist. Parbhani - 431506',
    className: 'Class XII',
    stream: 'Science',
    division: 'A',
    rollNumber: '12103',
    academicYear: '2026-2027',
    initialPassword: 'Student@123'
  });

  const loadData = async () => {
    const list = await api.getStudents(
      selectedClass === 'All' ? undefined : selectedClass,
      selectedStream === 'All' ? undefined : selectedStream,
      search || undefined
    );
    setStudents(list);
  };

  useEffect(() => {
    loadData();
  }, [selectedClass, selectedStream, search]);

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      if (formData.sixDigitId.length !== 6) {
        setErrorMsg('Student ID must be exactly 6 digits.');
        return;
      }

      const created = await api.createStudent(formData);
      setSuccessMsg(`Student account created for ${created.fullName} (ID: ${created.sixDigitId}).`);
      setSlipStudent(created);
      setInitialPassword(formData.initialPassword);
      setShowAddModal(false);
      loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create student account.');
    }
  };

  const handleUpdateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editStudent) return;
    try {
      await api.updateStudent(editStudent);
      setSuccessMsg(`Student profile for ${editStudent.fullName} updated successfully.`);
      setEditStudent(null);
      loadData();
    } catch {
      alert('Error updating student profile.');
    }
  };

  const handleToggleActive = async (id: string) => {
    if (confirm(`Are you sure you want to toggle active status for Student ID ${id}?`)) {
      await api.toggleStudentStatus(id);
      loadData();
    }
  };

  const handleResetPassword = async (student: Student) => {
    const pwd = prompt(`Enter new initial password for ${student.fullName} (${student.sixDigitId}):`, 'Student@123');
    if (pwd) {
      await api.resetStudentPassword(student.sixDigitId, pwd);
      setSlipStudent(student);
      setInitialPassword(pwd);
      setSuccessMsg(`Password for ${student.fullName} reset to '${pwd}'. Credential slip generated.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Student Registrar
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Student Admissions & Management</h2>
          <p className="text-xs text-[#88776C]">
            Manage student registrations, 6-digit ID assignments, credentials, and records.
          </p>
        </div>

        <button
          onClick={() => {
            const nextId = `${125000 + students.length + 1}`;
            setFormData(prev => ({
              ...prev,
              sixDigitId: nextId,
              rollNumber: `${12100 + students.length + 1}`
            }));
            setShowAddModal(true);
          }}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Add New Student
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg('')} className="text-[#78815B] hover:text-[#4B5238]">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#88776C] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, 6-digit ID, or roll no..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Class Filter */}
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#633B2E] focus:bg-white focus:outline-hidden"
          >
            <option value="All">All Classes</option>
            <option value="Class XI">Class XI</option>
            <option value="Class XII">Class XII</option>
          </select>

          {/* Stream Filter */}
          <select
            value={selectedStream}
            onChange={(e) => setSelectedStream(e.target.value)}
            className="px-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-semibold text-[#633B2E] focus:bg-white focus:outline-hidden"
          >
            <option value="All">All Streams</option>
            <option value="Science">Science</option>
            <option value="Commerce">Commerce</option>
            <option value="Arts">Arts</option>
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
          <h4 className="font-extrabold text-[#633B2E] text-sm">
            Enrolled Students Registry ({students.length})
          </h4>
          <span className="text-[10px] text-[#88776C]">
            Maharashtra State Board HSC Curriculum
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">6-Digit ID</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Class & Stream</th>
                <th className="py-3 px-4 text-center">Div / Roll</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {students.map((s) => (
                <tr key={s.sixDigitId} className="hover:bg-[#FAF5EE]/40 transition">
                  <td className="py-3 px-4 font-mono font-bold text-[#A94730]">
                    {s.sixDigitId}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-[#39302C]">{s.fullName}</div>
                    <div className="text-[10px] text-[#88776C]">Father: {s.fatherName}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#633B2E] block">{s.className}</span>
                    <span className="text-[10px] text-[#88776C]">{s.stream}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-bold text-[#39302C]">Div {s.division}</span>
                    <div className="text-[10px] font-mono text-[#88776C]">#{s.rollNumber}</div>
                  </td>
                  <td className="py-3 px-4 text-[#88776C]">{s.mobile}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      s.isActive ? 'bg-[#EDF0E5] text-[#78815B]' : 'bg-red-100 text-red-700'
                    }`}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSlipStudent(s);
                          setInitialPassword('Student@123');
                        }}
                        title="Print Credential Slip"
                        className="p-1.5 rounded-lg bg-[#FAF5EE] text-[#633B2E] hover:bg-[#E8D8CA] transition cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setEditStudent(s)}
                        title="Edit Student"
                        className="p-1.5 rounded-lg bg-[#FAF5EE] text-[#A94730] hover:bg-[#E8D8CA] transition cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleResetPassword(s)}
                        title="Reset Password"
                        className="p-1.5 rounded-lg bg-[#FAF5EE] text-[#78815B] hover:bg-[#E8D8CA] transition cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleActive(s.sixDigitId)}
                        title="Toggle Active/Deactivate"
                        className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD STUDENT MODAL (With 6-digit ID, initial password, mustChangePassword=true) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-[#853A2B] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-[#F0D6C5]" />
                <h3 className="font-bold text-base">Register New Student (Class XI / XII)</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-[#F0D6C5] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="p-6 overflow-y-auto space-y-4 text-xs">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="p-3 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C] space-y-1">
                <strong className="text-[#633B2E] block">Institutional Account Provisioning:</strong>
                <p className="text-[11px] text-[#88776C]">
                  A secure 6-digit ID is generated for login. The account will have <code>mustChangePassword=true</code> requiring the student to update their password upon first sign-in.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Six-Digit Institutional ID</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.sixDigitId}
                    onChange={(e) => setFormData({ ...formData, sixDigitId: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono font-bold text-[#A94730] focus:ring-2 focus:ring-[#A94730]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Temporary Initial Password</label>
                  <input
                    type="text"
                    required
                    value={formData.initialPassword}
                    onChange={(e) => setFormData({ ...formData, initialPassword: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono text-[#39302C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#633B2E] mb-1">Full Name (Student)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Shankar Kendre"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Father's Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fatherName}
                    onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Mother's Name</label>
                  <input
                    type="text"
                    required
                    value={formData.motherName}
                    onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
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
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Stream</label>
                  <select
                    value={formData.stream}
                    onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Science">Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Division</label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="A">Div A</option>
                    <option value="B">Div B</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Roll Number</label>
                  <input
                    type="text"
                    required
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Mobile Contact</label>
                  <input
                    type="text"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Date of Birth</label>
                  <input
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Permanent Residential Address</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div className="pt-4 border-t border-[#E8D8CA] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-white text-[#633B2E] border border-[#E8D8CA] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-xl shadow-xs cursor-pointer"
                >
                  Create Student & Issue ID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT STUDENT MODAL */}
      {editStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-extrabold text-[#633B2E] text-sm">
                Edit Student Details ({editStudent.sixDigitId})
              </h3>
              <button onClick={() => setEditStudent(null)} className="text-[#88776C] hover:text-[#39302C]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateStudent} className="space-y-3">
              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editStudent.fullName}
                  onChange={(e) => setEditStudent({ ...editStudent, fullName: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Class</label>
                  <select
                    value={editStudent.className}
                    onChange={(e) => setEditStudent({ ...editStudent, className: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Class XI">Class XI</option>
                    <option value="Class XII">Class XII</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Stream</label>
                  <select
                    value={editStudent.stream}
                    onChange={(e) => setEditStudent({ ...editStudent, stream: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="Science">Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Division</label>
                  <select
                    value={editStudent.division}
                    onChange={(e) => setEditStudent({ ...editStudent, division: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  >
                    <option value="A">Div A</option>
                    <option value="B">Div B</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Roll Number</label>
                  <input
                    type="text"
                    required
                    value={editStudent.rollNumber}
                    onChange={(e) => setEditStudent({ ...editStudent, rollNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Mobile Contact</label>
                <input
                  type="text"
                  required
                  value={editStudent.mobile}
                  onChange={(e) => setEditStudent({ ...editStudent, mobile: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Residential Address</label>
                <input
                  type="text"
                  required
                  value={editStudent.address}
                  onChange={(e) => setEditStudent({ ...editStudent, address: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-[#E8D8CA] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditStudent(null)}
                  className="px-4 py-2 bg-white text-[#633B2E] border border-[#E8D8CA] rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold rounded-xl"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Credential Slip Modal */}
      <CredentialSlipModal
        isOpen={Boolean(slipStudent)}
        onClose={() => setSlipStudent(null)}
        student={slipStudent}
        initialPassword={initialPassword}
      />
    </div>
  );
};

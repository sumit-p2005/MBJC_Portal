import React, { useState, useEffect } from 'react';
import {
  GraduationCap, UserPlus, Search, Edit, Trash2, KeyRound,
  CheckCircle2, X, AlertCircle, BookOpen
} from 'lucide-react';
import { api } from '../../services/api';
import { Teacher } from '../../types';

export const AdminTeachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTeacher, setEditTeacher] = useState<Teacher | null>(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [search, setSearch] = useState('');

  const [formData, setFormData] = useState({
    sixDigitId: '225004',
    fullName: '',
    qualification: 'M.Sc., B.Ed.',
    designation: 'Lecturer',
    mobile: '+91 ',
    email: '',
    assignedClasses: ['Class XII Science'],
    assignedSubjects: ['Physics (PHY101)'],
    initialPassword: 'Teacher@123'
  });

  const loadData = async () => {
    const list = await api.getTeachers();
    setTeachers(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createTeacher(formData);
      setSuccessMsg(`Teacher account for ${formData.fullName} (ID: ${formData.sixDigitId}) created.`);
      setShowAddModal(false);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to add teacher.');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTeacher) return;
    try {
      await api.updateTeacher(editTeacher);
      setSuccessMsg(`Teacher ${editTeacher.fullName} updated.`);
      setEditTeacher(null);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to update teacher.');
    }
  };

  const handleToggleActive = async (id: string) => {
    if (confirm(`Toggle active status for Lecturer ID ${id}?`)) {
      await api.toggleTeacherStatus(id);
      loadData();
    }
  };

  const filtered = teachers.filter(t =>
    t.fullName.toLowerCase().includes(search.toLowerCase()) ||
    t.sixDigitId.includes(search) ||
    t.designation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Faculty Administration
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Teacher Management & Subject Allocation</h2>
          <p className="text-xs text-[#88776C]">
            Manage junior college lecturers, designations, 6-digit IDs, and class assignments.
          </p>
        </div>

        <button
          onClick={() => {
            setFormData(prev => ({ ...prev, sixDigitId: `${225000 + teachers.length + 1}` }));
            setShowAddModal(true);
          }}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Add Lecturer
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

      {/* Search */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#88776C] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search teacher by name, ID or designation..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
          />
        </div>
        <span className="text-xs font-semibold text-[#88776C] hidden sm:inline">
          {filtered.length} Registered Lecturers
        </span>
      </div>

      {/* Teachers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t) => (
          <div
            key={t.sixDigitId}
            className="bg-white rounded-3xl border border-[#E8D8CA] shadow-xs p-6 flex flex-col justify-between space-y-4 hover:border-[#A94730] transition"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#78815B] text-white flex items-center justify-center font-bold text-lg shadow-xs">
                  {t.fullName.replace('Prof. ', '').charAt(0)}
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  t.isActive ? 'bg-[#EDF0E5] text-[#78815B]' : 'bg-red-100 text-red-700'
                }`}>
                  {t.isActive ? 'Active Staff' : 'Inactive'}
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-base text-[#633B2E]">{t.fullName}</h3>
                <p className="text-xs text-[#A94730] font-semibold">{t.designation} • {t.qualification}</p>
                <div className="text-[11px] font-mono text-[#88776C] mt-0.5">Faculty ID: {t.sixDigitId}</div>
              </div>

              <div className="space-y-2 text-xs bg-[#FAF5EE]/60 p-3 rounded-2xl border border-[#E8D8CA]">
                <div>
                  <span className="text-[#88776C] block text-[10px] font-bold uppercase">Teaching Classes:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {t.assignedClasses.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white rounded-md text-[10px] font-semibold text-[#39302C] border border-[#E8D8CA]">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <span className="text-[#88776C] block text-[10px] font-bold uppercase">Assigned Subjects:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {t.assignedSubjects.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#EDF0E5] rounded-md text-[10px] font-semibold text-[#78815B] border border-[#D6DDC7]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8D8CA] flex justify-between items-center text-xs">
              <span className="text-[#88776C]">{t.mobile}</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setEditTeacher(t)}
                  className="p-1.5 rounded-lg bg-[#FAF5EE] text-[#633B2E] hover:bg-[#E8D8CA] transition cursor-pointer"
                  title="Edit Teacher"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleToggleActive(t.sixDigitId)}
                  className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition cursor-pointer"
                  title="Toggle Active"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-lg w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Add New Junior College Lecturer</h3>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">6-Digit Faculty ID</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.sixDigitId}
                    onChange={(e) => setFormData({ ...formData, sixDigitId: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono font-bold text-[#A94730]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Initial Password</label>
                  <input
                    type="text"
                    required
                    value={formData.initialPassword}
                    onChange={(e) => setFormData({ ...formData, initialPassword: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prof. Anant Deshpande"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Qualification</label>
                  <input
                    type="text"
                    required
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Designation</label>
                  <input
                    type="text"
                    required
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                  <label className="block font-bold text-[#633B2E] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="prof.name@mbjc.edu.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  Create Faculty Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

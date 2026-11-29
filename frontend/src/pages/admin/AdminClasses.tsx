import React, { useState, useEffect } from 'react';
import { BookOpen, PlusCircle, Building2, CheckCircle2, Award, X, Edit } from 'lucide-react';
import { api } from '../../services/api';
import { Subject, Teacher } from '../../types';

export const AdminClasses: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStream, setSelectedStream] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState<Partial<Subject>>({
    code: 'BIO102',
    name: '',
    className: 'Class XII',
    stream: 'Science',
    teacherId: '225002',
    teacherName: 'Prof. S. M. Deshmukh',
    maxMarks: 100,
    subjectType: 'Compulsory'
  });

  const loadData = async () => {
    const subs = await api.getSubjects(
      selectedClass === 'All' ? undefined : selectedClass,
      selectedStream === 'All' ? undefined : selectedStream
    );
    setSubjects(subs);
    const tList = await api.getTeachers();
    setTeachers(tList);
  };

  useEffect(() => {
    loadData();
  }, [selectedClass, selectedStream]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code || !formData.name) return;
    try {
      await api.createSubject(formData as Subject);
      setSuccessMsg(`Subject ${formData.name} (${formData.code}) added successfully.`);
      setShowAddModal(false);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to add subject.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Academic Structure
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Classes, Streams & Subject Curriculum</h2>
          <p className="text-xs text-[#88776C]">
            Maharashtra State Board Curriculum • Class XI (FyJC) & Class XII (HSC)
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> Add Subject Course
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

      {/* College Structure Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#A94730] uppercase">
            <Building2 className="w-4 h-4" /> Science Stream
          </div>
          <h3 className="font-extrabold text-base text-[#633B2E]">HSC Science (General & Bifocal)</h3>
          <p className="text-xs text-[#88776C]">
            Physics, Chemistry, Mathematics & Statistics, Biology, English, Marathi. Class XI & XII.
          </p>
          <div className="pt-2 flex gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-0.5 bg-[#FAF5EE] rounded text-[#633B2E] border border-[#E8D8CA]">Div A</span>
            <span className="px-2 py-0.5 bg-[#FAF5EE] rounded text-[#633B2E] border border-[#E8D8CA]">Div B</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#78815B] uppercase">
            <Building2 className="w-4 h-4" /> Commerce Stream
          </div>
          <h3 className="font-extrabold text-base text-[#633B2E]">HSC Commerce</h3>
          <p className="text-xs text-[#88776C]">
            Book Keeping & Accountancy, Economics, Organization of Commerce (OCM), English, Marathi.
          </p>
          <div className="pt-2 flex gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-0.5 bg-[#FAF5EE] rounded text-[#633B2E] border border-[#E8D8CA]">Div A</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#DCA58B] uppercase">
            <Building2 className="w-4 h-4" /> Arts Stream
          </div>
          <h3 className="font-extrabold text-base text-[#633B2E]">HSC Arts / Humanities</h3>
          <p className="text-xs text-[#88776C]">
            History, Political Science, Economics, Marathi Literature, English.
          </p>
          <div className="pt-2 flex gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-0.5 bg-[#FAF5EE] rounded text-[#633B2E] border border-[#E8D8CA]">Div A</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-wrap gap-2 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {['All', 'Class XI', 'Class XII'].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedClass(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedClass === c ? 'bg-[#A94730] text-white shadow-xs' : 'bg-[#FAF5EE] text-[#633B2E] hover:bg-[#E8D8CA]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Science', 'Commerce', 'Arts'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStream(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedStream === st ? 'bg-[#633B2E] text-white shadow-xs' : 'bg-[#FAF5EE] text-[#633B2E] hover:bg-[#E8D8CA]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Subjects Table */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h4 className="font-extrabold text-[#633B2E] text-sm">
          Active Subject Offerings ({subjects.length})
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF5EE] text-[#633B2E] uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Code</th>
                <th className="py-3 px-4">Subject Name</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Stream</th>
                <th className="py-3 px-4">Assigned Lecturer</th>
                <th className="py-3 px-4 text-center">Max Marks</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D8CA]">
              {subjects.map((sub) => (
                <tr key={`${sub.code}-${sub.className}`} className="hover:bg-[#FAF5EE]/40 transition">
                  <td className="py-3 px-4 font-mono font-bold text-[#A94730]">{sub.code}</td>
                  <td className="py-3 px-4 font-bold text-[#39302C]">{sub.name}</td>
                  <td className="py-3 px-4 text-[#633B2E] font-medium">{sub.className}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF5EE] text-[#A94730] border border-[#E8D8CA]">
                      {sub.stream}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#39302C]">{sub.teacherName}</td>
                  <td className="py-3 px-4 text-center font-bold text-[#633B2E]">{sub.maxMarks}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#EDF0E5] text-[#78815B]">
                      {sub.subjectType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Add New Subject to Curriculum</h3>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Subject Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BIO102"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-mono text-[#A94730] font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Max Marks</label>
                  <input
                    type="number"
                    required
                    value={formData.maxMarks}
                    onChange={(e) => setFormData({ ...formData, maxMarks: parseInt(e.target.value) || 100 })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Subject Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advanced Biology & Practical"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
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
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Assigned Teacher</label>
                <select
                  value={formData.teacherName}
                  onChange={(e) => {
                    const t = teachers.find(item => item.fullName === e.target.value);
                    setFormData({
                      ...formData,
                      teacherName: e.target.value,
                      teacherId: t?.sixDigitId || ''
                    });
                  }}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl"
                >
                  {teachers.map(t => (
                    <option key={t.sixDigitId} value={t.fullName}>
                      {t.fullName} ({t.designation})
                    </option>
                  ))}
                </select>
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
                  Save Subject Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Bell, PlusCircle, Edit, Trash2, CheckCircle2, AlertCircle, X, Download, Send } from 'lucide-react';
import { api } from '../../services/api';
import { Notice } from '../../types';

export const AdminNotices: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editNotice, setEditNotice] = useState<Notice | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState<Partial<Notice>>({
    title: '',
    content: '',
    category: 'General',
    targetAudience: 'All Students',
    isUrgent: false,
    postedBy: 'Dr. S. B. Patil (Principal)'
  });

  const loadData = async () => {
    const list = await api.getNotices();
    setNotices(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;
    try {
      await api.createNotice(formData);
      setSuccessMsg(`Notice "${formData.title}" published to portal.`);
      setShowAddModal(false);
      setFormData({
        title: '',
        content: '',
        category: 'General',
        targetAudience: 'All Students',
        isUrgent: false,
        postedBy: 'Dr. S. B. Patil (Principal)'
      });
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to publish notice.');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editNotice) return;
    try {
      await api.updateNotice(editNotice);
      setSuccessMsg(`Notice updated.`);
      setEditNotice(null);
      loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Failed to update notice.');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this circular notice?')) {
      await api.deleteNotice(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Official Bulletins & Circulars
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">College Notice Board Management</h2>
          <p className="text-xs text-[#88776C]">
            Publish administrative, examination, holiday, and fee notices to students and faculty.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> Issue New Notice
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

      {/* Notices Grid */}
      <div className="space-y-4">
        {notices.map((n) => (
          <div
            key={n.id}
            className={`p-6 rounded-3xl border shadow-xs transition bg-white ${
              n.isUrgent ? 'border-red-300 ring-1 ring-red-100' : 'border-[#E8D8CA]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  n.isUrgent ? 'bg-red-100 text-red-800' : 'bg-[#EDF0E5] text-[#78815B]'
                }`}>
                  {n.category}
                </span>
                <span className="text-[10px] text-[#88776C] bg-[#FAF5EE] px-2 py-0.5 rounded-md border border-[#E8D8CA]">
                  Audience: {n.targetAudience}
                </span>
                {n.isUrgent && (
                  <span className="text-[10px] font-bold text-red-700">Urgent</span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#88776C]">{n.publishedDate}</span>
                <button
                  onClick={() => setEditNotice(n)}
                  className="p-1 rounded-md text-[#633B2E] hover:bg-[#FAF5EE] transition"
                  title="Edit"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(n.id)}
                  className="p-1 rounded-md text-red-600 hover:bg-red-50 transition"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h3 className="text-base font-extrabold text-[#633B2E] mt-1">{n.title}</h3>
            <p className="text-xs text-[#39302C] leading-relaxed mt-2">{n.content}</p>

            <div className="mt-4 pt-3 border-t border-[#E8D8CA] flex justify-between items-center text-xs text-[#88776C]">
              <span>Issued by: <strong className="text-[#633B2E]">{n.postedBy}</strong></span>
              <span className="text-[10px] text-[#78815B] font-semibold">Active Circular</span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-lg w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Publish Official College Notice</h3>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Notice Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Second Term HSC Eligibility Form Submission"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C] font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="General">General</option>
                    <option value="Examination">Examination</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Fees">Fees</option>
                    <option value="Important Circular">Important Circular</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#633B2E] mb-1">Target Audience</label>
                  <select
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl font-bold"
                  >
                    <option value="All Students">All Students</option>
                    <option value="Class XI">Class XI Only</option>
                    <option value="Class XII">Class XII (HSC) Only</option>
                    <option value="Teachers">Teachers / Faculty</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Notice Content</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter detailed notice circular announcement..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="urgent"
                  checked={formData.isUrgent}
                  onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
                  className="w-4 h-4 rounded text-[#A94730]"
                />
                <label htmlFor="urgent" className="font-bold text-red-700 cursor-pointer">
                  Mark as Urgent Notice (Red Alert Banner)
                </label>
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
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-lg w-full shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
              <h3 className="font-bold text-sm text-[#633B2E]">Edit Notice</h3>
              <button onClick={() => setEditNotice(null)}><X className="w-5 h-5 text-[#88776C]" /></button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-3">
              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editNotice.title}
                  onChange={(e) => setEditNotice({ ...editNotice, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#633B2E] mb-1">Content</label>
                <textarea
                  rows={4}
                  required
                  value={editNotice.content}
                  onChange={(e) => setEditNotice({ ...editNotice, content: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                />
              </div>

              <div className="pt-3 border-t border-[#E8D8CA] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditNotice(null)}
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
    </div>
  );
};

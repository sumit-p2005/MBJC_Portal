import React, { useState, useEffect } from 'react';
import { Bell, Filter, Download, Calendar, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/api';
import { Notice } from '../../types';

export const StudentNotices: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeNotice, setActiveNotice] = useState<Notice | null>(null);

  useEffect(() => {
    api.getNotices('Class XII').then(setNotices);
  }, []);

  const categories = ['All', 'General', 'Examination', 'Holiday', 'Fees', 'Important Circular'];

  const filtered = selectedCategory === 'All'
    ? notices
    : notices.filter(n => n.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Official Announcements
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">College Notice Board & Circulars</h2>
          <p className="text-xs text-[#88776C]">
            Mahatma Basweshwar Junior College, Devnandra • Session 2026–2027
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#633B2E]">
          <Bell className="w-4 h-4 text-[#A94730]" />
          <span>{filtered.length} Active Circulars</span>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl border border-[#E8D8CA] shadow-xs">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                isSelected
                  ? 'bg-[#A94730] text-white shadow-xs'
                  : 'text-[#633B2E] hover:bg-[#FAF5EE]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl border border-[#E8D8CA] text-center text-xs text-[#88776C]">
            No notices found under "{selectedCategory}" category.
          </div>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              className={`p-6 rounded-3xl border shadow-xs transition bg-white ${
                n.isUrgent ? 'border-red-300 ring-1 ring-red-100' : 'border-[#E8D8CA]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      n.isUrgent
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : 'bg-[#EDF0E5] text-[#78815B] border border-[#D6DDC7]'
                    }`}
                  >
                    {n.category}
                  </span>
                  {n.isUrgent && (
                    <span className="text-[10px] font-bold text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> URGENT NOTICE
                    </span>
                  )}
                  <span className="text-[10px] text-[#88776C] bg-[#FAF5EE] px-2 py-0.5 rounded-md border border-[#E8D8CA]">
                    Audience: {n.targetAudience}
                  </span>
                </div>

                <div className="text-xs text-[#88776C] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#A94730]" />
                  <span>{n.publishedDate}</span>
                </div>
              </div>

              <h3 className="text-base font-extrabold text-[#633B2E] mt-1">{n.title}</h3>
              <p className="text-xs text-[#39302C] leading-relaxed mt-2">{n.content}</p>

              <div className="mt-4 pt-3 border-t border-[#E8D8CA] flex flex-wrap items-center justify-between text-xs text-[#88776C]">
                <span>Issued by: <strong className="text-[#633B2E]">{n.postedBy}</strong></span>

                <button
                  onClick={() => alert(`Downloading official college attachment for notice: "${n.title}"`)}
                  className="px-3 py-1 bg-[#FAF5EE] hover:bg-[#A94730] hover:text-white text-[#A94730] font-bold rounded-lg border border-[#E8D8CA] transition inline-flex items-center gap-1.5 cursor-pointer mt-1 sm:mt-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF Attachment
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

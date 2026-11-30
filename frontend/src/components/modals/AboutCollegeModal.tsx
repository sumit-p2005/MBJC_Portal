import React from 'react';
import { X, MapPin, Award, BookOpen, Building2, CheckCircle2 } from 'lucide-react';

interface AboutCollegeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutCollegeModal: React.FC<AboutCollegeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FAF5EE] border border-[#E8D8CA] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#853A2B] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/assets/mbjc-logo.png" alt="Mahatma Basweshwar Official College Logo" className="w-10 h-10 rounded-full bg-white object-contain border-2 border-[#DCA58B] p-0.5 shadow-sm" />
            <div>
              <h3 className="font-bold text-lg leading-tight">About Mahatma Basweshwar Junior College</h3>
              <p className="text-xs text-[#F0D6C5]">Devnandra, Tq. Pathri, Dist. Parbhani, Maharashtra</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#F0D6C5] hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#39302C]">
          {/* Campus Photograph */}
          <div className="rounded-xl overflow-hidden border border-[#E8D8CA] shadow-sm relative group">
            <img
              src="/assets/college-building.jpg"
              alt="Mahatma Basweshwar Junior College Building"
              className="w-full h-56 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <div className="text-white">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#A94730] text-white">
                  Official Campus Building
                </span>
                <p className="text-sm font-medium mt-1">
                  Mahatma Basweshwar Junior College, Devnandra, Maharashtra
                </p>
              </div>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded-xl border border-[#E8D8CA]">
              <span className="text-xs text-[#88776C] block">Affiliated Board</span>
              <span className="text-sm font-bold text-[#633B2E] flex items-center gap-1 mt-0.5">
                <Award className="w-4 h-4 text-[#A94730]" /> MSBSHSE
              </span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E8D8CA]">
              <span className="text-xs text-[#88776C] block">Academic Year</span>
              <span className="text-sm font-bold text-[#633B2E] flex items-center gap-1 mt-0.5">
                <BookOpen className="w-4 h-4 text-[#A94730]" /> 2026–2027
              </span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E8D8CA]">
              <span className="text-xs text-[#88776C] block">Streams Offered</span>
              <span className="text-sm font-bold text-[#633B2E] flex items-center gap-1 mt-0.5">
                <Building2 className="w-4 h-4 text-[#A94730]" /> Science, Arts, Com.
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3 text-sm leading-relaxed text-[#39302C]">
            <h4 className="font-bold text-[#633B2E] text-base border-b border-[#E8D8CA] pb-1">
              Institutional Heritage & Vision
            </h4>
            <p>
              Mahatma Basweshwar Junior College is a distinguished institution dedicated to providing high-quality Class XI and Class XII education to rural and semi-urban students in Devnandra, Pathri taluka, Parbhani district, Maharashtra.
            </p>
            <p>
              Inspired by the eternal philosophy of <em>"Kayakave Kailasa"</em> (Work is Worship) taught by Mahatma Basweshwar, the college fosters intellectual curiosity, moral integrity, and rigorous preparation for Higher Secondary Certificate (HSC) state examinations, NEET, MHT-CET, and competitive foundations.
            </p>
          </div>

          {/* Campus Architectural Note */}
          <div className="bg-[#EDF0E5] border border-[#D6DDC7] p-4 rounded-xl">
            <h5 className="font-semibold text-xs text-[#78815B] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#78815B]" /> Campus Architecture & Visual Palette
            </h5>
            <p className="text-xs text-[#39302C] leading-normal">
              The digital portal design echoes the actual college building: terracotta pillars, warm sand-colored walls, earthy cream verandas, dark brown window architraves, and lush campus landscaping.
            </p>
          </div>

          {/* Address */}
          <div className="flex items-start gap-2 text-xs text-[#88776C] bg-white p-3 rounded-xl border border-[#E8D8CA]">
            <MapPin className="w-4 h-4 text-[#A94730] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#39302C]">Campus Location:</strong> Mahatma Basweshwar Junior College, At Post Devnandra, Taluka Pathri, District Parbhani, Maharashtra - 431506.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white px-6 py-3 border-t border-[#E8D8CA] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-white bg-[#A94730] hover:bg-[#853A2B] rounded-xl transition shadow-xs"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};

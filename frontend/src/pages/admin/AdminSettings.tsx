import React, { useState } from 'react';
import {
  Settings, Building2, Palette, ShieldCheck, Database,
  RotateCcw, CheckCircle2, AlertCircle, Key
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { resetDemoStorage } from '../../services/api';
import { firebaseConfig } from '../../services/firebase';

export const AdminSettings: React.FC = () => {
  const { backendOnline } = useAuth();
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleResetData = () => {
    if (confirm('Are you sure you want to restore original sample demo data? This will reset local changes.')) {
      resetDemoStorage();
      setResetSuccess(true);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  const palette = [
    { name: 'Primary Terracotta', hex: '#A94730', use: 'Main branding, buttons, active highlights' },
    { name: 'Deep Brick Red', hex: '#853A2B', use: 'Dark headers, top bar, active pill' },
    { name: 'Warm Peach', hex: '#DCA58B', use: 'Secondary accents, card borders' },
    { name: 'Light Peach', hex: '#F0D6C5', use: 'Subtitle text, subtle tags' },
    { name: 'Cream Background', hex: '#F7EFE6', use: 'Main app body canvas' },
    { name: 'Warm White Cards', hex: '#FFFFFF', use: 'Content cards & elevated panels' },
    { name: 'Dark Brown Headings', hex: '#633B2E', use: 'Section headers, prominent titles' },
    { name: 'Main Text', hex: '#39302C', use: 'Body prose & readable copy' },
    { name: 'Muted Text', hex: '#88776C', use: 'Labels, metadata, placeholders' },
    { name: 'Olive Green', hex: '#78815B', use: 'Present attendance, completed fees' },
    { name: 'Light Green Background', hex: '#EDF0E5', use: 'Success badges & stats backing' },
    { name: 'Border Color', hex: '#E8D8CA', use: 'Subtle borders & card dividers' }
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            System Administration
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Portal Configuration & Architecture</h2>
          <p className="text-xs text-[#88776C]">
            Mahatma Basweshwar Junior College (MBJC) • Architectural Palette & Backend Settings
          </p>
        </div>

        <button
          onClick={handleResetData}
          className="px-4 py-2 bg-[#FAF5EE] hover:bg-red-50 hover:text-red-700 text-[#633B2E] border border-[#E8D8CA] hover:border-red-300 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#A94730]" /> Reset Sample Demo Data
        </button>
      </div>

      {resetSuccess && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Demo data successfully reset to seed defaults. Refreshing portal...</span>
        </div>
      )}

      {/* College Information Card */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h3 className="font-extrabold text-[#633B2E] text-sm flex items-center gap-2 border-b border-[#E8D8CA] pb-3">
          <Building2 className="w-4 h-4 text-[#A94730]" /> Institutional Identity & Location
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Institution Name:</span>
              <strong className="text-[#633B2E]">Mahatma Basweshwar Junior College</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Short Brand Name:</span>
              <strong className="text-[#A94730]">MBJC</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Campus Location:</span>
              <strong className="text-[#39302C]">Devnandra, Taluka Pathri, District Parbhani</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#88776C]">State & Country:</span>
              <strong className="text-[#39302C]">Maharashtra, India - 431506</strong>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Affiliation Board:</span>
              <strong className="text-[#39302C]">Maharashtra State Board (HSC)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Junior College Classes:</span>
              <strong className="text-[#39302C]">Class XI (FyJC) & Class XII (SyJC)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Academic Streams:</span>
              <strong className="text-[#39302C]">Science, Commerce, Arts</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#88776C]">Academic Year:</span>
              <strong className="text-[#A94730]">2026–2027</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Palette Reference Card */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-3">
          <h3 className="font-extrabold text-[#633B2E] text-sm flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#A94730]" /> Official Building-Inspired Color System
          </h3>
          <span className="text-[11px] text-[#88776C]">
            Directly derived from the Devnandra campus photograph
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
          {palette.map((p) => (
            <div key={p.hex} className="p-3 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/50 space-y-1.5">
              <div
                className="w-full h-8 rounded-xl border border-black/10 shadow-xs flex items-center justify-end px-2"
                style={{ backgroundColor: p.hex }}
              >
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/80 text-[#39302C]">
                  {p.hex}
                </span>
              </div>
              <strong className="text-[#633B2E] block truncate">{p.name}</strong>
              <p className="text-[10px] text-[#88776C] leading-snug">{p.use}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Backend & Firebase Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ASP.NET Core API */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-2">
            <h4 className="font-extrabold text-[#633B2E] text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#A94730]" /> C# ASP.NET Core Web API
            </h4>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              backendOnline ? 'bg-[#EDF0E5] text-[#78815B]' : 'bg-[#FAF5EE] text-[#88776C]'
            }`}>
              {backendOnline ? 'Online (Port 5000)' : 'Standby / Demo Mode'}
            </span>
          </div>
          <p className="text-xs text-[#88776C] leading-relaxed">
            The core backend is implemented in .NET 8 / C# with full RESTful controllers, Swagger documentation, session management, and persistent storage.
          </p>
          <div className="p-3 bg-[#FAF5EE] rounded-xl border border-[#E8D8CA] text-xs space-y-1">
            <span className="text-[#88776C] block">Swagger UI Documentation:</span>
            <code className="text-[#A94730] font-bold font-mono">http://localhost:5000/swagger</code>
          </div>
        </div>

        {/* Firebase Config */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b border-[#E8D8CA] pb-2">
            <h4 className="font-extrabold text-[#633B2E] text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-[#A94730]" /> Firebase Firestore Bridge
            </h4>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EDF0E5] text-[#78815B]">
              Ready for Production
            </span>
          </div>
          <p className="text-xs text-[#88776C] leading-relaxed">
            Configured for 13 Firestore collections: <code>users</code>, <code>students</code>, <code>teachers</code>, <code>classes</code>, <code>subjects</code>, <code>attendance</code>, <code>examinations</code>, <code>results</code>, <code>fees</code>, <code>feeTransactions</code>, <code>timetables</code>, <code>notices</code>, <code>settings</code>.
          </p>
          <div className="p-3 bg-[#FAF5EE] rounded-xl border border-[#E8D8CA] text-xs font-mono text-[#88776C] truncate">
            Project ID: <strong className="text-[#39302C]">{firebaseConfig.projectId}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

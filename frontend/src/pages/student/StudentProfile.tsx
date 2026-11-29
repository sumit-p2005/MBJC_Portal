import React, { useState } from 'react';
import { User, Phone, MapPin, Shield, CheckCircle2, Lock, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Student } from '../../types';

export const StudentProfile: React.FC = () => {
  const { profile, updateStudentPersonal } = useAuth();
  const student = profile as Student | null;

  const [mobile, setMobile] = useState(student?.mobile || '');
  const [address, setAddress] = useState(student?.address || '');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!student) {
    return <div className="p-8 text-center text-[#88776C]">Loading student profile...</div>;
  }

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    try {
      await updateStudentPersonal(mobile, address);
      setSuccessMsg('Personal contact information updated successfully.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header card */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-[#A94730] text-white flex items-center justify-center text-3xl font-black shadow-md border-4 border-[#FAF5EE]">
            {student.fullName.charAt(0)}
          </div>
          <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-[#EDF0E5] text-[#78815B] text-[10px] font-bold border border-[#D6DDC7]">
            Active
          </span>
        </div>

        <div className="text-center sm:text-left flex-1 space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-black text-[#633B2E]">{student.fullName}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF5EE] text-[#A94730] border border-[#E8D8CA]">
              {student.className} • {student.stream}
            </span>
          </div>
          <p className="text-xs text-[#88776C]">
            Mahatma Basweshwar Junior College, Devnandra • HSC 2026–2027
          </p>
          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-3 text-xs">
            <span className="bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA] font-mono text-[#633B2E]">
              ID: <strong>{student.sixDigitId}</strong>
            </span>
            <span className="bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA] text-[#633B2E]">
              Roll No: <strong>{student.rollNumber}</strong>
            </span>
            <span className="bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA] text-[#633B2E]">
              Division: <strong>{student.division}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Academic Info (Locked) vs Personal Info (Editable) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1: Academic Information (ReadOnly) */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8D8CA] pb-3">
            <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#A94730]" /> Academic Details
            </h3>
            <span className="text-[10px] font-semibold text-[#88776C] flex items-center gap-1 bg-[#FAF5EE] px-2 py-0.5 rounded-md border border-[#E8D8CA]">
              <Lock className="w-3 h-3 text-[#A94730]" /> Admin Controlled
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Institutional 6-Digit ID:</span>
              <strong className="font-mono text-[#633B2E]">{student.sixDigitId}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Board:</span>
              <strong className="text-[#39302C]">Maharashtra State Board (HSC)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Class & Academic Stream:</span>
              <strong className="text-[#39302C]">{student.className} - {student.stream}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Division & Roll Number:</span>
              <strong className="text-[#39302C]">Div {student.division} • #{student.rollNumber}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Academic Year:</span>
              <strong className="text-[#39302C]">{student.academicYear}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Admission Date:</span>
              <strong className="text-[#39302C]">{student.admissionDate}</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#88776C]">Institutional Email:</span>
              <strong className="font-mono text-[#A94730]">{student.sixDigitId}@student.mbjc.edu.in</strong>
            </div>
          </div>
        </div>

        {/* Section 2: Family & Demographic Details (ReadOnly) */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
          <div className="border-b border-[#E8D8CA] pb-3">
            <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
              <User className="w-4 h-4 text-[#A94730]" /> Student & Family Information
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Full Name:</span>
              <strong className="text-[#633B2E] uppercase">{student.fullName}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Father's Name:</span>
              <strong className="text-[#39302C]">{student.fatherName}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Mother's Name:</span>
              <strong className="text-[#39302C]">{student.motherName}</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E8D8CA]/50">
              <span className="text-[#88776C]">Date of Birth:</span>
              <strong className="text-[#39302C]">{student.dateOfBirth}</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#88776C]">Gender:</span>
              <strong className="text-[#39302C]">{student.gender}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Permitted Editable Contact Information */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <div>
          <h3 className="font-extrabold text-[#633B2E] text-base flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#A94730]" /> Permitted Personal Contact Information
          </h3>
          <p className="text-xs text-[#88776C] mt-0.5">
            You are permitted to update your active contact mobile number and residential postal address.
          </p>
        </div>

        {successMsg && (
          <div className="p-3 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-semibold rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSaveContact} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#633B2E] mb-1">
                Primary Contact Number (Mobile / WhatsApp)
              </label>
              <input
                type="text"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98223 45678"
                className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#633B2E] mb-1">
                Permanent Residential Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Village / Town, Taluka, District, PIN"
                className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Changes...' : 'Save Contact Details'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

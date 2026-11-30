import React, { useState } from 'react';
import {
  Lock, UserCheck, Shield, GraduationCap, Eye, EyeOff,
  CheckCircle2, ArrowRight, Building2, Award, Sparkles, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { AboutCollegeModal } from '../components/modals/AboutCollegeModal';

export const LoginPage: React.FC = () => {
  const { login, backendOnline } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role>('Student');
  const [sixDigitId, setSixDigitId] = useState('125001');
  const [password, setPassword] = useState('Student@123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!sixDigitId || sixDigitId.length !== 6) {
      setError('Please enter a valid 6-digit institutional ID.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const res = await login(sixDigitId, password, selectedRole);
      if (!res.success) {
        setError(res.message);
      }
    } catch {
      setError('Failed to sign in. Please verify your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (role: Role, id: string, pass: string) => {
    setSelectedRole(role);
    setSixDigitId(id);
    setPassword(pass);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F7EFE6] flex flex-col justify-between selection:bg-[#A94730] selection:text-white">
      {/* Top Banner */}
      <div className="bg-[#853A2B] text-white px-4 py-1.5 text-xs font-medium flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 rounded bg-[#A94730] text-[10px] font-bold uppercase">
            HSC 2026–2027
          </span>
          <span className="hidden sm:inline">
            Mahatma Basweshwar Junior College, Devnandra, Maharashtra
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-[#F0D6C5] flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#78815B]"></span>
            {backendOnline ? 'C# ASP.NET Core API Connected' : 'DEMO MODE ACTIVE'}
          </span>
          <button
            onClick={() => setShowAbout(true)}
            className="hover:underline text-[11px] cursor-pointer"
          >
            About College
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-[#E8D8CA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          {/* LEFT SECTION: College Campus Identity & Building Image (5 cols) */}
          <div className="lg:col-span-5 bg-[#FAF5EE] border-b lg:border-b-0 lg:border-r border-[#E8D8CA] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Background subtle watermark */}
            <div className="space-y-6 relative z-10">
              {/* College Header */}
              <div className="flex items-center space-x-3">
                <img
                  src="/assets/mbjc-logo.png"
                  alt="Mahatma Basweshwar Official College Logo"
                  className="w-12 h-12 rounded-full shadow-md border-2 border-[#DCA58B] bg-white object-contain p-0.5 shrink-0"
                />
                <div>
                  <h2 className="text-lg font-black text-[#633B2E] tracking-tight leading-tight">
                    Mahatma Basweshwar
                  </h2>
                  <p className="text-xs font-bold text-[#A94730] uppercase tracking-wider">
                    Junior College • Devnandra
                  </p>
                </div>
              </div>

              {/* Real College Building Photo */}
              <div className="rounded-2xl overflow-hidden border border-[#E8D8CA] shadow-md relative group">
                <img
                  src="/assets/college-building.jpg"
                  alt="Mahatma Basweshwar Junior College Building, Devnandra"
                  className="w-full h-52 object-cover object-center group-hover:scale-102 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3.5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#A94730] rounded-md inline-block w-fit mb-1">
                    Actual Campus Building
                  </span>
                  <p className="text-xs font-semibold leading-snug">
                    Devnandra, Taluka Pathri, District Parbhani
                  </p>
                  <p className="text-[10px] text-[#F0D6C5]">
                    Maharashtra State Board (Class XI & XII)
                  </p>
                </div>
              </div>

              {/* Campus Architecture Note */}
              <div className="bg-white p-3.5 rounded-2xl border border-[#E8D8CA] space-y-1.5 text-xs text-[#39302C]">
                <div className="flex items-center gap-1.5 font-bold text-[#633B2E]">
                  <Building2 className="w-4 h-4 text-[#A94730]" />
                  <span>College Architectural Identity</span>
                </div>
                <p className="text-[11px] text-[#88776C] leading-relaxed">
                  The portal reflects our college's architectural palette: terracotta borders and pillars, warm peach sand-stucco walls, and natural greenery.
                </p>
              </div>
            </div>

            {/* Bottom Quote */}
            <div className="pt-4 border-t border-[#E8D8CA] relative z-10 text-[11px] text-[#88776C] flex items-center justify-between">
              <span>"कायकावे कैलास" • Work is Worship</span>
              <button
                onClick={() => setShowAbout(true)}
                className="text-[#A94730] font-semibold hover:underline"
              >
                View Details →
              </button>
            </div>
          </div>

          {/* RIGHT SECTION: Sign-In Card (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white">
            <div>
              {/* Role Selection Tabs */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-black text-[#633B2E]">
                    Sign In to Portal
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#EDF0E5] text-[#78815B] font-bold border border-[#D6DDC7]">
                    Academic 2026–27
                  </span>
                </div>
                <p className="text-xs text-[#88776C] mb-4">
                  Select your institutional role and enter your 6-digit ID credentials.
                </p>

                {/* Role Tabs */}
                <div className="grid grid-cols-3 gap-2 p-1.5 bg-[#FAF5EE] rounded-2xl border border-[#E8D8CA]">
                  {(['Student', 'Teacher', 'Admin'] as Role[]).map((r) => {
                    const isSelected = selectedRole === r;
                    const Icon = r === 'Student' ? GraduationCap : r === 'Teacher' ? UserCheck : Shield;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setSelectedRole(r);
                          if (r === 'Admin') {
                            setSixDigitId('999999');
                            setPassword('Admin@123');
                          } else if (r === 'Teacher') {
                            setSixDigitId('225001');
                            setPassword('Teacher@123');
                          } else {
                            setSixDigitId('125001');
                            setPassword('Student@123');
                          }
                          setError('');
                        }}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#A94730] text-white shadow-sm'
                            : 'text-[#633B2E] hover:bg-white/80'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{r === 'Admin' ? 'Principal / Office' : r}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{error}</span>
                  </div>
                )}

                {/* 6-Digit ID Field */}
                <div>
                  <label className="block text-xs font-bold text-[#633B2E] mb-1">
                    Six-Digit Institutional ID
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={sixDigitId}
                      onChange={(e) => setSixDigitId(e.target.value.replace(/\D/g, ''))}
                      placeholder={selectedRole === 'Admin' ? '999999' : selectedRole === 'Teacher' ? '225001' : '125001'}
                      className="w-full px-4 py-3 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-sm font-mono font-semibold text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730] tracking-wider transition"
                    />
                    <div className="absolute right-3 top-3 text-[10px] text-[#88776C] font-mono">
                      {sixDigitId.length}/6 digits
                    </div>
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-[#633B2E]">
                      Password
                    </label>
                    <span className="text-[11px] text-[#88776C]">
                      Default: Role@123
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter account password"
                      className="w-full px-4 py-3 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-sm text-[#39302C] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#A94730] transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-[#88776C] hover:text-[#39302C]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center space-x-2 text-[#39302C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded text-[#A94730] focus:ring-[#A94730] border-[#E8D8CA]"
                    />
                    <span>Remember my 6-digit ID</span>
                  </label>
                  <span className="text-[#88776C]">Devnandra Campus</span>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 bg-[#A94730] hover:bg-[#853A2B] text-white font-bold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
                >
                  {loading ? (
                    'Verifying Credentials...'
                  ) : (
                    <>
                      <span>Enter {selectedRole} Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* QUICK 1-CLICK DEMO ACCESS CARDS */}
            <div className="mt-6 pt-5 border-t border-[#E8D8CA]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#633B2E] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#A94730]" />
                  1-Click Demo Login Profiles
                </span>
                <span className="text-[10px] bg-[#FAF5EE] text-[#88776C] px-2 py-0.5 rounded border border-[#E8D8CA]">
                  Testing Ready
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {/* Admin */}
                <button
                  type="button"
                  onClick={() => handleQuickFill('Admin', '999999', 'Admin@123')}
                  className="p-2 rounded-xl border border-[#E8D8CA] bg-[#FAF5EE] hover:bg-white hover:border-[#A94730] text-left transition cursor-pointer group"
                >
                  <span className="text-[9px] font-bold text-[#A94730] uppercase block">Principal</span>
                  <strong className="text-xs text-[#633B2E] truncate block">Dr. S. Patil</strong>
                  <span className="text-[10px] font-mono text-[#88776C] block">999999</span>
                </button>

                {/* Teacher */}
                <button
                  type="button"
                  onClick={() => handleQuickFill('Teacher', '225001', 'Teacher@123')}
                  className="p-2 rounded-xl border border-[#E8D8CA] bg-[#FAF5EE] hover:bg-white hover:border-[#A94730] text-left transition cursor-pointer group"
                >
                  <span className="text-[9px] font-bold text-[#78815B] uppercase block">Physics HOD</span>
                  <strong className="text-xs text-[#633B2E] truncate block">Prof. Kendre</strong>
                  <span className="text-[10px] font-mono text-[#88776C] block">225001</span>
                </button>

                {/* Student 1 (First Login with Password Update) */}
                <button
                  type="button"
                  onClick={() => handleQuickFill('Student', '125001', 'Student@123')}
                  className="p-2 rounded-xl border border-[#E8D8CA] bg-[#FAF5EE] hover:bg-white hover:border-[#A94730] text-left transition cursor-pointer group relative"
                >
                  <span className="text-[9px] font-bold text-[#A94730] uppercase block">Class XII Sci</span>
                  <strong className="text-xs text-[#633B2E] truncate block">Rohan Kendre</strong>
                  <span className="text-[10px] font-mono text-[#88776C] block">125001 (1st Login)</span>
                </button>

                {/* Student 2 */}
                <button
                  type="button"
                  onClick={() => handleQuickFill('Student', '125002', 'Student@123')}
                  className="p-2 rounded-xl border border-[#E8D8CA] bg-[#FAF5EE] hover:bg-white hover:border-[#A94730] text-left transition cursor-pointer group"
                >
                  <span className="text-[9px] font-bold text-[#78815B] uppercase block">Class XII Com</span>
                  <strong className="text-xs text-[#633B2E] truncate block">Pooja Deshmukh</strong>
                  <span className="text-[10px] font-mono text-[#88776C] block">125002</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-3 px-4 text-center text-xs text-[#88776C] border-t border-[#E8D8CA] bg-white/70">
        Mahatma Basweshwar Junior College, Devnandra, Taluka Pathri, District Parbhani, Maharashtra - 431506
      </footer>

      {/* About College Modal */}
      <AboutCollegeModal isOpen={showAbout} onClose={() => setShowAbout(false)} />
    </div>
  );
};

import React, { useState } from 'react';
import { LogOut, Bell, Info, Menu, X, CheckCircle, ShieldCheck, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AboutCollegeModal } from '../modals/AboutCollegeModal';

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const { user, role, logout, backendOnline } = useAuth();
  const [showAbout, setShowAbout] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full h-[84px] sm:h-[88px] bg-white border-b border-[#E8D8CA] z-[1000] shadow-xs flex flex-col justify-between">
        {/* Top Info Notice Bar */}
        <div className="bg-[#853A2B] text-white text-[11px] h-[26px] sm:h-[28px] px-3 sm:px-6 flex items-center justify-between font-medium shrink-0">
          <div className="flex items-center space-x-2 truncate">
            <span className="bg-[#A94730] px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider text-white shrink-0">
              Official
            </span>
            <span className="truncate hidden sm:inline">
              Mahatma Basweshwar Junior College, Devnandra • Academic Year 2026–2027 (MSBSHSE Board)
            </span>
            <span className="truncate sm:hidden text-[10px]">
              MBJC Devnandra • Session 2026–2027
            </span>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-[#F0D6C5]">
              <CheckCircle className="w-3 h-3 text-[#EDF0E5]" />
              {backendOnline ? 'C# API Online' : 'Demo Mode'}
            </span>
            <button
              onClick={() => setShowAbout(true)}
              className="hover:text-[#F0D6C5] flex items-center gap-1 cursor-pointer transition text-[11px]"
            >
              <Info className="w-3 h-3" /> <span className="hidden xs:inline">About</span> College
            </button>
          </div>
        </div>

        {/* Main Header Content */}
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 h-[58px] sm:h-[60px] flex items-center justify-between shrink-0">
          {/* Left: Mobile Menu + College Branding */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {onToggleSidebar && (
              <button
                onClick={onToggleSidebar}
                className="lg:hidden p-2 rounded-xl text-[#633B2E] bg-[#FAF5EE] hover:bg-[#F0D6C5] transition border border-[#E8D8CA] shrink-0 cursor-pointer"
                aria-label="Toggle Navigation"
              >
                {isSidebarOpen ? <X className="w-5 h-5 text-[#A94730]" /> : <Menu className="w-5 h-5" />}
              </button>
            )}

            <div className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer" onClick={() => setShowAbout(true)}>
              <img
                src="/assets/mbjc-logo.png"
                alt="Mahatma Basweshwar Official College Logo"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full shadow-xs border-2 border-[#DCA58B] bg-white object-contain p-0.5 shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <h1 className="font-extrabold text-[#633B2E] text-base sm:text-lg tracking-tight leading-tight">
                    MBJC Portal
                  </h1>
                  <span className="hidden md:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF0E5] text-[#78815B] border border-[#D6DDC7]">
                    HSC Jr. College
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-[#88776C] font-medium truncate max-w-[150px] sm:max-w-md">
                  महात्मा बसवेश्वर कनिष्ठ महाविद्यालय, देवनंद्रा (पाथरी)
                </p>
              </div>
            </div>
          </div>

          {/* Right: Quick Actions & Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Status Pill */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#633B2E]">
              <span className="w-2 h-2 rounded-full bg-[#78815B] animate-pulse"></span>
              <span className="font-semibold">{role} Portal</span>
            </div>

            {/* User Profile Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-[#E8D8CA] hover:bg-[#FAF5EE] transition text-left cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[#A94730] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  {user?.name ? user.name.charAt(0) : 'U'}
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-bold text-[#633B2E] leading-tight truncate max-w-[130px]">
                    {user?.name || 'User'}
                  </div>
                  <div className="text-[10px] text-[#88776C] font-mono leading-tight">
                    ID: {user?.sixDigitId}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#88776C] hidden sm:block" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E8D8CA] rounded-2xl shadow-xl py-2 z-50 animate-fade-in">
                  <div className="px-4 py-2 border-b border-[#E8D8CA] bg-[#FAF5EE]/60">
                    <p className="text-xs font-bold text-[#633B2E]">{user?.name}</p>
                    <p className="text-[11px] text-[#88776C] font-mono">ID: {user?.sixDigitId}</p>
                    <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#A94730] text-white">
                      {role}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      setShowAbout(true);
                    }}
                    className="w-full px-4 py-2 text-left text-xs text-[#39302C] hover:bg-[#FAF5EE] flex items-center gap-2 transition"
                  >
                    <Info className="w-4 h-4 text-[#A94730]" /> About College & Campus
                  </button>

                  <div className="border-t border-[#E8D8CA] my-1"></div>

                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      logout();
                    }}
                    className="w-full px-4 py-2 text-left text-xs text-red-700 hover:bg-red-50 flex items-center gap-2 transition font-medium cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-700" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* About College Modal */}
      <AboutCollegeModal isOpen={showAbout} onClose={() => setShowAbout(false)} />
    </>
  );
};

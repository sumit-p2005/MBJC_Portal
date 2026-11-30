import React from 'react';
import {
  LayoutDashboard, UserCheck, Calendar, Clock, Award,
  CreditCard, Bell, LogOut, Users, GraduationCap,
  BookOpen, CheckSquare, Settings, FileText, ChevronRight, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export type StudentTab = 'dashboard' | 'profile' | 'attendance' | 'timetable' | 'results' | 'fees' | 'notices';
export type TeacherTab = 'dashboard' | 'profile' | 'classes' | 'attendance' | 'marks' | 'timetable' | 'notices';
export type AdminTab = 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'exams' | 'fees' | 'timetable' | 'notices' | 'settings';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: any) => void;
  isOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpen,
  onCloseMobile
}) => {
  const { role, user, logout } = useAuth();

  const handleTabClick = (tab: string) => {
    onSelectTab(tab);
    if (onCloseMobile) onCloseMobile();
  };

  const studentItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: UserCheck },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'results', label: 'Results & Marks', icon: Award },
    { id: 'fees', label: 'Fee Details', icon: CreditCard },
    { id: 'notices', label: 'Notices', icon: Bell }
  ];

  const teacherItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: UserCheck },
    { id: 'classes', label: 'My Classes', icon: GraduationCap },
    { id: 'attendance', label: 'Attendance Management', icon: CheckSquare },
    { id: 'marks', label: 'Marks Entry', icon: Award },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'notices', label: 'Notices', icon: Bell }
  ];

  const adminItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Student Management', icon: Users },
    { id: 'teachers', label: 'Teacher Management', icon: GraduationCap },
    { id: 'classes', label: 'Classes & Subjects', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'exams', label: 'Examinations & Results', icon: Award },
    { id: 'fees', label: 'Fee Management', icon: CreditCard },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'notices', label: 'Notices', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const items = role === 'Student' ? studentItems : role === 'Teacher' ? teacherItems : adminItems;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[1150] lg:hidden transition-opacity duration-300"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 w-[290px] max-w-[85vw] h-full bg-white z-[1200] shadow-2xl flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-out select-none lg:fixed lg:top-[88px] lg:left-0 lg:w-[280px] lg:h-[calc(100vh-88px)] lg:z-[900] lg:border-r lg:border-[#E8D8CA] lg:shadow-xs ${
          isOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile-Only Drawer Header */}
        <div className="lg:hidden bg-[#853A2B] text-white p-4 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center space-x-2.5">
            <img
              src="/assets/mbjc-logo.png"
              alt="MBJC"
              className="w-10 h-10 rounded-full bg-white object-contain border-2 border-[#DCA58B] p-0.5 shadow-sm"
            />
            <div>
              <h3 className="font-extrabold text-base tracking-tight leading-tight">MBJC Portal</h3>
              <p className="text-[10px] text-[#F0D6C5] font-medium">Mahatma Basweshwar Jr. College</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-xl text-[#F0D6C5] hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close Navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile User Profile Strip */}
        <div className="lg:hidden px-4 py-3 bg-[#FAF5EE] border-b border-[#E8D8CA] flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#A94730] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
            <div>
              <div className="text-xs font-bold text-[#633B2E] truncate max-w-[130px]">
                {user?.name || 'User'}
              </div>
              <div className="text-[10px] text-[#88776C] font-mono leading-tight">
                ID: {user?.sixDigitId}
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EDF0E5] text-[#78815B] border border-[#D6DDC7]">
            {role}
          </span>
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="py-4 px-3 overflow-y-auto space-y-1 flex-1">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#88776C]">
            {role} Navigation
          </div>

          {items.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#A94730] text-white shadow-xs'
                    : 'text-[#39302C] hover:bg-[#FAF5EE] hover:text-[#633B2E]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#88776C]'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#E8D8CA] bg-[#FAF5EE]/70 shrink-0">
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-700 hover:bg-red-50 hover:text-red-800 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-red-600" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

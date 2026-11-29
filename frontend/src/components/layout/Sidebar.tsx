import React from 'react';
import {
  LayoutDashboard, UserCheck, Calendar, Clock, Award,
  CreditCard, Bell, LogOut, Users, GraduationCap,
  BookOpen, CheckSquare, Settings, FileText, ChevronRight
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
  const { role, logout } = useAuth();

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
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-white border-r border-[#E8D8CA] flex flex-col justify-between transition-transform duration-200 ease-in-out shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Navigation Items */}
        <div className="py-4 px-3 overflow-y-auto space-y-1">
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
        <div className="p-3 border-t border-[#E8D8CA] bg-[#FAF5EE]/50">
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

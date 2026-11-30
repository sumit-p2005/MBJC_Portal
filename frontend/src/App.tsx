import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { PasswordChangeModal } from './components/modals/PasswordChangeModal';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentAttendance } from './pages/student/StudentAttendance';
import { StudentTimetable } from './pages/student/StudentTimetable';
import { StudentResults } from './pages/student/StudentResults';
import { StudentFees } from './pages/student/StudentFees';
import { StudentNotices } from './pages/student/StudentNotices';

// Teacher Pages
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { TeacherProfile } from './pages/teacher/TeacherProfile';
import { TeacherClasses } from './pages/teacher/TeacherClasses';
import { TeacherAttendance } from './pages/teacher/TeacherAttendance';
import { TeacherMarksEntry } from './pages/teacher/TeacherMarksEntry';
import { TeacherTimetable } from './pages/teacher/TeacherTimetable';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminTeachers } from './pages/admin/AdminTeachers';
import { AdminClasses } from './pages/admin/AdminClasses';
import { AdminAttendance } from './pages/admin/AdminAttendance';
import { AdminExams } from './pages/admin/AdminExams';
import { AdminFees } from './pages/admin/AdminFees';
import { AdminTimetable } from './pages/admin/AdminTimetable';
import { AdminNotices } from './pages/admin/AdminNotices';
import { AdminSettings } from './pages/admin/AdminSettings';

const MainLayout: React.FC = () => {
  const { user, role, isLoading } = useAuth();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7EFE6] flex items-center justify-center">
        <div className="text-center space-y-3">
          <img src="/assets/mbjc-logo.png" alt="MBJC" className="w-16 h-16 rounded-full border-2 border-[#DCA58B] bg-white object-contain p-1 mx-auto animate-pulse shadow-md" />
          <p className="text-xs font-bold text-[#633B2E] tracking-wider uppercase">
            Loading Mahatma Basweshwar Junior College Portal...
          </p>
        </div>
      </div>
    );
  }

  if (!user || !role) {
    return <LoginPage />;
  }

  // Render role-specific page
  const renderContent = () => {
    if (role === 'Student') {
      switch (currentTab) {
        case 'dashboard':
          return <StudentDashboard onNavigateTab={setCurrentTab} />;
        case 'profile':
          return <StudentProfile />;
        case 'attendance':
          return <StudentAttendance />;
        case 'timetable':
          return <StudentTimetable />;
        case 'results':
          return <StudentResults />;
        case 'fees':
          return <StudentFees />;
        case 'notices':
          return <StudentNotices />;
        default:
          return <StudentDashboard onNavigateTab={setCurrentTab} />;
      }
    }

    if (role === 'Teacher') {
      switch (currentTab) {
        case 'dashboard':
          return <TeacherDashboard onNavigateTab={setCurrentTab} />;
        case 'profile':
          return <TeacherProfile />;
        case 'classes':
          return <TeacherClasses onNavigateTab={setCurrentTab} />;
        case 'attendance':
          return <TeacherAttendance />;
        case 'marks':
          return <TeacherMarksEntry />;
        case 'timetable':
          return <TeacherTimetable />;
        case 'notices':
          return <StudentNotices />;
        default:
          return <TeacherDashboard onNavigateTab={setCurrentTab} />;
      }
    }

    if (role === 'Admin') {
      switch (currentTab) {
        case 'dashboard':
          return <AdminDashboard onNavigateTab={setCurrentTab} />;
        case 'students':
          return <AdminStudents />;
        case 'teachers':
          return <AdminTeachers />;
        case 'classes':
          return <AdminClasses />;
        case 'attendance':
          return <AdminAttendance />;
        case 'exams':
          return <AdminExams />;
        case 'fees':
          return <AdminFees />;
        case 'timetable':
          return <AdminTimetable />;
        case 'notices':
          return <AdminNotices />;
        case 'settings':
          return <AdminSettings />;
        default:
          return <AdminDashboard onNavigateTab={setCurrentTab} />;
      }
    }

    return <LoginPage />;
  };

  return (
    <div className="min-h-screen bg-[#F7EFE6] text-[#39302C] selection:bg-[#A94730] selection:text-white relative">
      {/* Fixed Header */}
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Fixed Left Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isOpen={isSidebarOpen}
        onCloseMobile={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area - Explicit top offsets ensuring zero overlap with fixed header (88px desktop / 84px mobile) */}
      <main className="lg:ml-[280px] min-h-screen pt-[104px] sm:pt-[112px] lg:pt-[116px] px-4 sm:px-6 lg:px-8 pb-10 transition-all duration-200">
        <div className="max-w-7xl mx-auto space-y-6">
          {renderContent()}
        </div>
      </main>

      {/* Mandatory First-Login Password Change Modal */}
      <PasswordChangeModal />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}

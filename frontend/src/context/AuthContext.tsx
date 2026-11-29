import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Student, Teacher, Role } from '../types';
import { api, isBackendReachable, initDemoStorage } from '../services/api';

interface AuthContextType {
  user: User | null;
  role: Role | null;
  profile: Student | Teacher | null;
  token: string | null;
  mustChangePassword: boolean;
  demoMode: boolean;
  backendOnline: boolean;
  isLoading: boolean;
  login: (sixDigitId: string, password: string, selectedRole: string) => Promise<{ success: boolean; message: string; mustChangePassword?: boolean }>;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
  updateStudentPersonal: (mobile: string, address: string) => Promise<{ success: boolean }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = 'mbjc_auth_user';
const AUTH_ROLE_KEY = 'mbjc_auth_role';
const AUTH_TOKEN_KEY = 'mbjc_auth_token';
const AUTH_PROFILE_KEY = 'mbjc_auth_profile';
const AUTH_MUST_CHANGE_KEY = 'mbjc_auth_must_change';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [profile, setProfile] = useState<Student | Teacher | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [mustChangePassword, setMustChangePassword] = useState<boolean>(false);
  const [demoMode] = useState<boolean>(true);
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    initDemoStorage();

    // Check backend status
    isBackendReachable().then(online => {
      setBackendOnline(online);
    });

    // Restore saved session
    try {
      const savedUser = localStorage.getItem(AUTH_USER_KEY);
      const savedRole = localStorage.getItem(AUTH_ROLE_KEY);
      const savedToken = localStorage.getItem(AUTH_TOKEN_KEY);
      const savedProfile = localStorage.getItem(AUTH_PROFILE_KEY);
      const savedMustChange = localStorage.getItem(AUTH_MUST_CHANGE_KEY);

      if (savedUser && savedToken && savedRole) {
        setUser(JSON.parse(savedUser));
        setRole(savedRole as Role);
        setToken(savedToken);
        if (savedProfile) setProfile(JSON.parse(savedProfile));
        setMustChangePassword(savedMustChange === 'true');
      }
    } catch {
      // Clear on error
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.removeItem(AUTH_ROLE_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (sixDigitId: string, password: string, selectedRole: string) => {
    setIsLoading(true);
    try {
      const res = await api.login(sixDigitId, password, selectedRole);
      if (res.success && res.user) {
        setUser(res.user);
        setRole(res.user.role as Role);
        setToken(res.token);
        setProfile(res.profile || null);
        setMustChangePassword(Boolean(res.mustChangePassword));

        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user));
        localStorage.setItem(AUTH_ROLE_KEY, res.user.role);
        localStorage.setItem(AUTH_TOKEN_KEY, res.token);
        if (res.profile) localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(res.profile));
        localStorage.setItem(AUTH_MUST_CHANGE_KEY, res.mustChangePassword ? 'true' : 'false');

        return { success: true, message: res.message, mustChangePassword: res.mustChangePassword };
      }
      return { success: false, message: res.message || 'Login failed.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    setProfile(null);
    setToken(null);
    setMustChangePassword(false);
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_ROLE_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_PROFILE_KEY);
    localStorage.removeItem(AUTH_MUST_CHANGE_KEY);
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!user) return { success: false, message: 'No active session.' };
    const res = await api.changePassword(user.sixDigitId, currentPassword, newPassword);
    if (res.success) {
      setMustChangePassword(false);
      localStorage.setItem(AUTH_MUST_CHANGE_KEY, 'false');
      if (user) {
        user.mustChangePassword = false;
        setUser({ ...user });
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      }
    }
    return res;
  };

  const updateStudentPersonal = async (mobile: string, address: string) => {
    if (!user) return { success: false };
    const res = await api.updateStudentPersonal(user.sixDigitId, mobile, address);
    if (res.success && profile) {
      const updated = { ...profile, mobile, address } as Student;
      setProfile(updated);
      localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(updated));
    }
    return res;
  };

  const refreshProfile = async () => {
    if (!user) return;
    if (user.role === 'Student') {
      const s = await api.getStudentById(user.sixDigitId);
      if (s) {
        setProfile(s);
        localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(s));
      }
    } else if (user.role === 'Teacher') {
      const teachers = await api.getTeachers();
      const t = teachers.find(item => item.sixDigitId === user.sixDigitId);
      if (t) {
        setProfile(t);
        localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(t));
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        profile,
        token,
        mustChangePassword,
        demoMode,
        backendOnline,
        isLoading,
        login,
        logout,
        changePassword,
        updateStudentPersonal,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};

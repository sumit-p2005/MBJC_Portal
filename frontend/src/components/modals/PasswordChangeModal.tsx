import React, { useState } from 'react';
import { Lock, ShieldAlert, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const PasswordChangeModal: React.FC = () => {
  const { user, mustChangePassword, changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!mustChangePassword || !user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation password do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await changePassword(currentPassword, newPassword);
      if (!res.success) {
        setError(res.message || 'Could not update password. Please check your credentials.');
      }
    } catch {
      setError('An error occurred while updating your password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FAF5EE] border-2 border-[#A94730] rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        {/* Banner */}
        <div className="bg-[#853A2B] text-white p-5 flex items-start space-x-3">
          <div className="p-2.5 rounded-xl bg-white/10 shrink-0 mt-0.5">
            <ShieldAlert className="w-6 h-6 text-[#F0D6C5]" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">First Login Security Update</h3>
            <p className="text-xs text-[#F0D6C5] mt-1">
              For security reasons, your account ({user.sixDigitId}) requires you to set a personal password before accessing the MBJC portal.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#633B2E] mb-1">
              Current Temporary Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="e.g. Student@123"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E8D8CA] rounded-xl text-sm text-[#39302C] focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-[#88776C] hover:text-[#39302C]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#633B2E] mb-1">
              New Personal Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new strong password"
              className="w-full px-3.5 py-2.5 bg-white border border-[#E8D8CA] rounded-xl text-sm text-[#39302C] focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#633B2E] mb-1">
              Confirm New Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-3.5 py-2.5 bg-white border border-[#E8D8CA] rounded-xl text-sm text-[#39302C] focus:outline-hidden focus:ring-2 focus:ring-[#A94730]"
            />
          </div>

          <div className="bg-[#EDF0E5] border border-[#D6DDC7] p-3 rounded-xl text-xs text-[#39302C]">
            <p className="font-semibold text-[#78815B] flex items-center gap-1 mb-1">
              <CheckCircle className="w-3.5 h-3.5" /> Institutional Password Rule:
            </p>
            <p className="text-[11px] text-[#88776C]">
              Never share your credentials with fellow students. Your 6-digit ID remains permanently assigned to you.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 bg-[#A94730] hover:bg-[#853A2B] text-white font-semibold text-sm rounded-xl transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Updating Password...' : 'Save Password & Enter Portal'}
          </button>
        </form>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  User,
  Mail,
  Building2,
  Save,
  Camera,
  Lock,
  Shield,
  Calendar,
  MapPin,
  Phone,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const InstituteAdminProfile = () => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState('info');

  const [profile, setProfile] = useState({
    name: user?.name || 'Institute Admin',
    email: user?.email || 'admin@institute.edu',
    institute: 'Smart LMS Institute',
    phone: '+91 44 1234 5678',
    address: 'Smart LMS Campus, Anna Nagar, Chennai - 600 040',
    role: 'Institute Admin',
  });

  const [password, setPassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (password.newPassword !== password.confirmPassword) return;
    setPasswordSaved(true);
    setPassword({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setPasswordSaved(false), 3000);
  };

  const initials = profile.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Profile header card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-6">
        <div className="h-28 bg-gradient-to-r from-slate-700 to-slate-800" />
        <div className="px-6 pb-6 -mt-14 relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:gap-6">
            <div className="relative">
              <div className="w-28 h-28 rounded-2xl border-4 border-white bg-slate-600 flex items-center justify-center shadow-lg">
                <span className="text-3xl font-bold text-white">{initials}</span>
              </div>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 w-9 h-9 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                title="Change photo"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 sm:mt-0 sm:flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
              <p className="text-slate-600 font-medium flex items-center mt-1">
                <Shield className="w-4 h-4 mr-1.5" />
                {profile.role}
              </p>
              <p className="text-gray-500 flex items-center mt-1">
                <Mail className="w-4 h-4 mr-1.5" />
                {profile.email}
              </p>
              <p className="text-sm text-gray-500 flex items-center mt-1">
                <Building2 className="w-4 h-4 mr-1.5" />
                {profile.institute}
              </p>
            </div>
            <div className="hidden sm:block text-right text-sm text-gray-500">
              <p className="flex items-center justify-end">
                <Calendar className="w-4 h-4 mr-1" />
                Last login: Today
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveSection('info')}
          className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-colors ${
            activeSection === 'info'
              ? 'bg-slate-700 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Account Info
        </button>
        <button
          onClick={() => setActiveSection('security')}
          className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-colors ${
            activeSection === 'security'
              ? 'bg-slate-700 text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          Security
        </button>
      </div>

      {/* Account Info */}
      {activeSection === 'info' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <User className="w-5 h-5 mr-2 text-slate-600" />
              Account Information
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Update your profile and institute details</p>
          </div>
          <form onSubmit={handleSave} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="admin@institute.edu"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
                  <Building2 className="w-4 h-4 mr-1" />
                  Institute Name
                </label>
                <input
                  type="text"
                  value={profile.institute}
                  onChange={(e) => setProfile((p) => ({ ...p, institute: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Institute name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  Phone
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="+91 44 1234 5678"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  Institute Address
                </label>
                <input
                  type="text"
                  value={profile.address}
                  onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Campus address"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                className="inline-flex items-center px-5 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-800 font-medium transition-colors"
              >
                <Save className="w-5 h-5 mr-2" />
                {saved ? 'Saved!' : 'Save Changes'}
              </button>
              {saved && (
                <span className="text-sm text-green-600 font-medium">Profile updated successfully.</span>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Security */}
      {activeSection === 'security' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Lock className="w-5 h-5 mr-2 text-slate-600" />
              Change Password
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Use a strong password to keep your account secure</p>
          </div>
          <form onSubmit={handleChangePassword} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
              <input
                type="password"
                value={password.currentPassword}
                onChange={(e) => setPassword((p) => ({ ...p, currentPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
              <input
                type="password"
                value={password.newPassword}
                onChange={(e) => setPassword((p) => ({ ...p, newPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="••••••••"
              />
              <p className="text-xs text-gray-500 mt-1">Minimum 8 characters, include letters and numbers</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={password.confirmPassword}
                onChange={(e) => setPassword((p) => ({ ...p, confirmPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="••••••••"
              />
              {password.confirmPassword && password.newPassword !== password.confirmPassword && (
                <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
              )}
            </div>
            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={
                  !password.currentPassword ||
                  !password.newPassword ||
                  password.newPassword !== password.confirmPassword
                }
                className="inline-flex items-center px-5 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Lock className="w-5 h-5 mr-2" />
                {passwordSaved ? 'Password Updated!' : 'Update Password'}
              </button>
              {passwordSaved && (
                <span className="text-sm text-green-600 font-medium">Password changed successfully.</span>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default InstituteAdminProfile;

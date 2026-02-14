import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Building2,
  IdCard,
  Save,
  Camera,
  Lock,
  Bell,
  Shield,
  BookOpen,
  Award,
  Calendar,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StudentProfile = () => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  const [personal, setPersonal] = useState({
    name: user?.name || 'Rahul Kumar',
    email: user?.email || 'rahul.kumar@institute.edu',
    studentId: user?.studentId || 'ST2024001',
    department: 'Computer Science & Engineering',
    phone: '+91 98765 43210',
    dateOfBirth: '2002-05-15',
    address: '123, College Road, Chennai - 600 001',
  });

  const [password, setPassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    courseUpdates: true,
    assignmentReminders: true,
    announcementDigest: false,
  });

  const handleSavePersonal = (e) => {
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

  const initials = personal.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const stats = [
    { label: 'Courses Enrolled', value: '5', icon: BookOpen },
    { label: 'Certificates', value: '2', icon: Award },
    { label: 'Member Since', value: 'Aug 2024', icon: Calendar },
  ];

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      {/* Header with avatar and stats */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-6">
        <div className="h-24 bg-gradient-to-r from-green-600 to-emerald-600" />
        <div className="px-6 pb-6 -mt-12 relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl border-4 border-white bg-green-600 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">{initials}</span>
              </div>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-lg shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                title="Change photo"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 sm:mt-0 sm:flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{personal.name}</h1>
              <p className="text-gray-600 flex items-center mt-1">
                <Mail className="w-4 h-4 mr-1.5 text-gray-500" />
                {personal.email}
              </p>
              <p className="text-sm text-gray-500 flex items-center mt-1">
                <IdCard className="w-4 h-4 mr-1.5" />
                {personal.studentId} · {personal.department}
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100"
              >
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                  <p className="font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-green-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Personal Info */}
      {activeTab === 'personal' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <User className="w-5 h-5 mr-2 text-green-600" />
              Personal Information
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Update your profile details</p>
          </div>
          <form onSubmit={handleSavePersonal} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={personal.name}
                  onChange={(e) => setPersonal((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  value={personal.email}
                  onChange={(e) => setPersonal((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50"
                  placeholder="email@example.com"
                  readOnly
                />
                <p className="text-xs text-gray-500 mt-1">Contact support to change email</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Student ID</label>
                <input
                  type="text"
                  value={personal.studentId}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
                <input
                  type="text"
                  value={personal.department}
                  onChange={(e) => setPersonal((p) => ({ ...p, department: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  Phone
                </label>
                <input
                  type="tel"
                  value={personal.phone}
                  onChange={(e) => setPersonal((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth</label>
                <input
                  type="date"
                  value={personal.dateOfBirth}
                  onChange={(e) => setPersonal((p) => ({ ...p, dateOfBirth: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
                <Building2 className="w-4 h-4 mr-1" />
                Address
              </label>
              <textarea
                value={personal.address}
                onChange={(e) => setPersonal((p) => ({ ...p, address: e.target.value }))}
                rows={2}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                placeholder="Your address"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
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
      {activeTab === 'security' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-600" />
              Change Password
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Keep your account secure</p>
          </div>
          <form onSubmit={handleChangePassword} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
              <input
                type="password"
                value={password.currentPassword}
                onChange={(e) => setPassword((p) => ({ ...p, currentPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
              <input
                type="password"
                value={password.newPassword}
                onChange={(e) => setPassword((p) => ({ ...p, newPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="••••••••"
              />
              <p className="text-xs text-gray-500 mt-1">Min 8 characters, include letters and numbers</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={password.confirmPassword}
                onChange={(e) => setPassword((p) => ({ ...p, confirmPassword: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-green-600" />
              Notification Preferences
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Choose what you want to be notified about</p>
          </div>
          <div className="p-6 space-y-4">
            {[
              { key: 'emailAlerts', label: 'Email alerts for new announcements', sub: 'Get instant emails for important updates' },
              { key: 'courseUpdates', label: 'Course and lesson updates', sub: 'When new content is added to your courses' },
              { key: 'assignmentReminders', label: 'Assignment and test reminders', sub: 'Deadline reminders and upcoming tests' },
              { key: 'announcementDigest', label: 'Weekly announcement digest', sub: 'Summary of announcements every week' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between p-4 rounded-xl border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div>
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{item.sub}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(e) =>
                    setNotifications((n) => ({ ...n, [item.key]: e.target.checked }))
                  }
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500 mt-1"
                />
              </label>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setSaved(true);
                  setTimeout(() => setSaved(false), 2000);
                }}
                className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Preferences
              </button>
              {saved && (
                <span className="ml-3 text-sm text-green-600 font-medium">Preferences saved.</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProfile;

import React, { useState } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  BookOpen,
  BarChart3,
  Bell,
  Settings,
  User,
  Menu,
  X,
  LogOut,
  GraduationCap,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const InstituteAdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const displayName = user?.name || user?.email || 'Admin';

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/institute-admin/dashboard' },
    { icon: Building2, label: 'Departments', path: '/institute-admin/departments' },
    { icon: Users, label: 'Users & Roles', path: '/institute-admin/users' },
    { icon: BookOpen, label: 'Courses', path: '/institute-admin/courses' },
    { icon: Bell, label: 'Notifications', path: '/institute-admin/notifications' },
    { icon: BarChart3, label: 'Reports', path: '/institute-admin/reports' },
    { icon: Settings, label: 'Settings', path: '/institute-admin/settings' },
    { icon: User, label: 'Profile', path: '/institute-admin/profile' },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-700 to-slate-800 text-white transition-transform duration-300`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-600">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <GraduationCap className="w-6 h-6 text-slate-700" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Smart LMS</h1>
              <p className="text-xs text-slate-400">Institute Admin</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-slate-300">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="px-4 py-6 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 160px)' }}>
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive(item.path) ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-300 hover:bg-slate-600'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-600">
          <div className="flex items-center space-x-3 px-3 py-2">
            <div className="bg-slate-600 p-2 rounded-full">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{displayName}</p>
              <p className="text-xs text-slate-400">Institute Admin</p>
            </div>
          </div>
        </div>
      </aside>

      <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 hover:bg-gray-100 p-2 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center space-x-3 px-3 py-2 hover:bg-gray-100 rounded-lg"
              >
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <span className="hidden md:block font-medium text-gray-900">{displayName}</span>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border py-2 z-50">
                  <button
                    onClick={() => { navigate('/institute-admin/profile'); setProfileOpen(false); }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </button>
                  <button
                    onClick={async () => { await logout(); setProfileOpen(false); navigate('/login'); }}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
      )}
    </div>
  );
};

export default InstituteAdminLayout;

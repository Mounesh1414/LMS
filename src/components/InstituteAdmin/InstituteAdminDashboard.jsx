import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, BookOpen, TrendingUp, BarChart3, ChevronRight, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const InstituteAdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { departments, users, courses } = useAppData();
  const displayName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Admin';

  const activeCourses = courses.filter((c) => c.status === 'active').length;
  const stats = [
    { label: 'Departments', value: String(departments.length), sub: 'Active', icon: Building2, color: 'bg-slate-100 text-slate-600', path: '/institute-admin/departments' },
    { label: 'Total Users', value: String(users.length), sub: 'Registered', icon: Users, color: 'bg-blue-100 text-blue-600', path: '/institute-admin/users' },
    { label: 'Active Courses', value: String(activeCourses), sub: `${courses.length} total`, icon: BookOpen, color: 'bg-emerald-100 text-emerald-600', path: '/institute-admin/courses' },
    { label: 'Completion Rate', value: '82%', sub: '+3% vs last year', icon: TrendingUp, color: 'bg-amber-100 text-amber-600', path: '/institute-admin/reports' },
  ];

  const recentActivity = [
    { action: 'New course published', detail: 'Machine Learning Basics - CSE501', time: new Date(Date.now() - 3600000) },
    { action: 'Bulk enrollment', detail: 'Web Dev Fundamentals - 25 students', time: new Date(Date.now() - 7200000) },
    { action: 'User role updated', detail: 'Priya Sharma → Trainer', time: new Date(Date.now() - 86400000) },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Welcome, {displayName}</h1>
        <p className="text-gray-600">Institute overview and quick actions</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <button
            key={i}
            onClick={() => navigate(stat.path)}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-slate-600" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Manage Departments', path: '/institute-admin/departments' },
              { label: 'Users & Roles', path: '/institute-admin/users' },
              { label: 'Courses', path: '/institute-admin/courses' },
              { label: 'Reports', path: '/institute-admin/reports' },
              { label: 'Settings', path: '/institute-admin/settings' },
              { label: 'Profile', path: '/institute-admin/profile' },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="p-4 border border-gray-200 rounded-xl text-left hover:bg-gray-50 flex items-center justify-between"
              >
                <span className="font-medium text-gray-900">{item.label}</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-slate-600" />
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {recentActivity.map((item, i) => (
              <li key={i} className="flex justify-between items-start text-sm">
                <div>
                  <p className="font-medium text-gray-900">{item.action}</p>
                  <p className="text-gray-500">{item.detail}</p>
                </div>
                <span className="text-gray-400 whitespace-nowrap ml-2">{dateUtils.getRelativeTime(item.time)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InstituteAdminDashboard;

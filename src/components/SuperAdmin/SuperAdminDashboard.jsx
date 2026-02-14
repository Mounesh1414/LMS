import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, GraduationCap, BookOpen, TrendingUp, ChevronRight, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { colleges, trainers, students, programs } = useAppData();
  const displayName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Admin';

  const totalStudents = students.reduce((sum, s) => sum + (s.enrolled || 0), 0) || students.length * 100;
  const stats = [
    { label: 'Colleges', value: String(colleges.length), sub: 'Active institutes', icon: Building2, color: 'bg-violet-500', path: '/super-admin/colleges' },
    { label: 'Trainers', value: String(trainers.length), sub: 'Across all colleges', icon: GraduationCap, color: 'bg-emerald-500', path: '/super-admin/trainers' },
    { label: 'Students', value: String(students.length), sub: 'In registry', icon: Users, color: 'bg-blue-500', path: '/super-admin/students' },
    { label: 'Programs', value: String(programs.length), sub: 'Active programs', icon: BookOpen, color: 'bg-amber-500', path: '/super-admin/programs' },
  ];

  const systemActivity = [
    { action: 'New college onboarded', detail: 'Tech Institute Chennai', time: new Date(Date.now() - 3600000) },
    { action: 'System backup completed', detail: 'Full backup', time: new Date(Date.now() - 7200000) },
    { action: 'Bulk user import', detail: 'North Campus - 120 users', time: new Date(Date.now() - 86400000) },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Welcome, {displayName}</h1>
        <p className="text-gray-600">System-wide overview and quick actions</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <button
            key={i}
            onClick={() => navigate(stat.path)}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-left hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-violet-600" />
            Quick Actions
          </h2>
          <div className="space-y-2">
            {[
              { label: 'Manage Colleges', path: '/super-admin/colleges' },
              { label: 'View Trainers', path: '/super-admin/trainers' },
              { label: 'Student Registry', path: '/super-admin/students' },
              { label: 'Programs & Courses', path: '/super-admin/programs' },
              { label: 'Generate Reports', path: '/super-admin/reports' },
              { label: 'System Settings', path: '/super-admin/system-setting' },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="w-full p-3 rounded-lg border border-gray-200 text-left hover:bg-gray-50 flex items-center justify-between"
              >
                <span className="font-medium text-gray-900">{item.label}</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-violet-600" />
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {systemActivity.map((item, i) => (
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

export default SuperAdminDashboard;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, ClipboardList, TrendingUp, Calendar, Bell, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TrainerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const displayName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Trainer';

  const stats = [
    { label: 'Active Courses', value: '5', icon: BookOpen, color: 'bg-blue-50 text-blue-600', path: '/trainer/courses' },
    { label: 'Total Students', value: '128', icon: Users, color: 'bg-purple-50 text-purple-600', path: '/trainer/students' },
    { label: 'Pending Assessments', value: '12', icon: ClipboardList, color: 'bg-amber-50 text-amber-600', path: '/trainer/assessments' },
    { label: 'Completion Rate', value: '87%', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
  ];

  const upcomingSessions = [
    { title: 'Web Dev - Module 3', time: '10:00 AM', date: 'Today' },
    { title: 'Data Science - Q&A', time: '2:00 PM', date: 'Tomorrow' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Welcome, {displayName}</h1>
        <p className="text-gray-600">Manage your courses and track student progress</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            onClick={() => stat.path && navigate(stat.path)}
            className={`bg-white rounded-2xl shadow-sm border border-gray-200 p-6 ${stat.path ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
          >
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-emerald-600" />
            Upcoming Sessions
          </h2>
          <div className="space-y-3">
            {upcomingSessions.map((s, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-xl flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-900">{s.title}</p>
                  <p className="text-sm text-gray-600">{s.date} · {s.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-emerald-600" />
            Recent Announcements
          </h2>
          <p className="text-gray-600 text-sm">No new announcements. Create one from the Announcements section.</p>
          <button
            onClick={() => navigate('/trainer/announcements')}
            className="mt-4 text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center"
          >
            Go to Announcements <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;

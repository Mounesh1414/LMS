import React, { useState } from 'react';
import { BarChart3, Download, TrendingUp, Users, BookOpen, Award, Calendar } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const Reports = () => {
  const { departments, users, courses } = useAppData();
  const [period, setPeriod] = useState('month');

  const totalEnrolled = courses.reduce((sum, c) => sum + (c.enrolled || 0), 0);
  const overviewStats = [
    { label: 'Total Enrollments', value: String(totalEnrolled), change: '+12%', icon: Users, color: 'bg-blue-500' },
    { label: 'Course Completions', value: String(Math.round(totalEnrolled * 0.75)), change: '+8%', icon: BookOpen, color: 'bg-emerald-500' },
    { label: 'Certificates Issued', value: String(Math.round(totalEnrolled * 0.57)), change: '+15%', icon: Award, color: 'bg-amber-500' },
    { label: 'Avg. Completion Rate', value: '82%', change: '+3%', icon: TrendingUp, color: 'bg-slate-600' },
  ];

  const departmentPerformance = departments.slice(0, 5).map((d) => ({
    name: d.code,
    enrollments: d.students,
    completed: Math.round(d.students * 0.85),
    rate: Math.min(95, 75 + (d.id % 20)),
  }));

  const recentActivity = [
    { action: 'Bulk enrollment completed', detail: 'CSE301 - 25 students', time: new Date(Date.now() - 3600000) },
    { action: 'New course published', detail: 'Machine Learning Basics', time: new Date(Date.now() - 7200000) },
    { action: 'Certificate batch generated', detail: 'Digital Marketing - 18 certificates', time: new Date(Date.now() - 86400000) },
    { action: 'Department report exported', detail: 'Q1 2026 - IT', time: new Date(Date.now() - 172800000) },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="w-7 h-7 mr-2 text-slate-600" />
            Reports
          </h1>
          <p className="text-gray-600 mt-1">Analytics and exportable reports</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 bg-white"
          >
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="quarter">This quarter</option>
            <option value="year">This year</option>
          </select>
          <button className="inline-flex items-center px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
            <Download className="w-5 h-5 mr-2" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {overviewStats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className="text-sm text-green-600 mt-1">{stat.change} from last period</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Department Performance</h2>
          <div className="space-y-4">
            {departmentPerformance.map((dept) => (
              <div key={dept.name} className="flex items-center gap-4">
                <div className="w-24 text-sm font-medium text-gray-700">{dept.name}</div>
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-600 rounded-full transition-all"
                    style={{ width: `${dept.rate}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{dept.rate}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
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

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Enrollment Report', 'Completion Report', 'Certificate Report', 'Department Summary', 'Trainer Performance', 'Student Progress'].map((name) => (
            <button
              key={name}
              className="p-4 border border-gray-200 rounded-lg text-left hover:bg-gray-50 flex items-center justify-between"
            >
              <span className="font-medium text-gray-900">{name}</span>
              <Download className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;

import React, { useState } from 'react';
import { BarChart3, Download, Building2, Users, TrendingUp, Calendar } from 'lucide-react';
import { dateUtils } from '../../utils/helpers';

const SuperAdminReports = () => {
  const [period, setPeriod] = useState('month');

  const systemStats = [
    { label: 'Total Colleges', value: '12', change: 'Active', icon: Building2, color: 'bg-violet-500' },
    { label: 'Total Students', value: '18,420', change: '+8%', icon: Users, color: 'bg-blue-500' },
    { label: 'Total Trainers', value: '248', change: '+5%', icon: Users, color: 'bg-emerald-500' },
    { label: 'Platform Completion', value: '79%', change: '+4%', icon: TrendingUp, color: 'bg-amber-500' },
  ];

  const collegeWise = [
    { name: 'SLMS-Main', students: 3240, completion: 84 },
    { name: 'EduPro Delhi', students: 2780, completion: 81 },
    { name: 'SLMS-North', students: 2100, completion: 78 },
    { name: 'SLMS-South', students: 1890, completion: 76 },
    { name: 'Tech Institute Pune', students: 1560, completion: 82 },
  ];

  const recentExports = [
    { name: 'Monthly enrollment report', time: new Date(Date.now() - 3600000) },
    { name: 'College-wise completion Q1', time: new Date(Date.now() - 86400000) },
    { name: 'Trainer performance summary', time: new Date(Date.now() - 172800000) },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="w-7 h-7 mr-2 text-violet-600" />
            Reports
          </h1>
          <p className="text-gray-600 mt-1">System-wide analytics and exports</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 bg-white"
          >
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="quarter">This quarter</option>
            <option value="year">This year</option>
          </select>
          <button className="inline-flex items-center px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors">
            <Download className="w-5 h-5 mr-2" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {systemStats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className="text-sm text-green-600 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">College-wise Performance</h2>
          <div className="space-y-4">
            {collegeWise.map((c) => (
              <div key={c.name} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-gray-700 truncate">{c.name}</div>
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-600 rounded-full"
                    style={{ width: `${c.completion}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-12 text-right">{c.completion}%</span>
                <span className="text-xs text-gray-500 w-16">({c.students})</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-violet-600" />
            Recent Exports
          </h2>
          <ul className="space-y-3">
            {recentExports.map((item, i) => (
              <li key={i} className="flex justify-between items-center text-sm">
                <span className="font-medium text-gray-900">{item.name}</span>
                <span className="text-gray-400">{dateUtils.getRelativeTime(item.time)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['College Summary', 'Enrollment Report', 'Completion Report', 'Trainer Performance', 'Student Progress', 'System Health'].map((name) => (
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

export default SuperAdminReports;

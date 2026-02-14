import React, { useState } from 'react';
import { GraduationCap, Plus, Search, Mail, Building2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const SuperAdminTrainers = () => {
  const { trainers } = useAppData();
  const [search, setSearch] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('all');
  const colleges = [...new Set(trainers.map((t) => t.college))];
  const filtered = trainers.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase());
    const matchCollege = collegeFilter === 'all' || t.college === collegeFilter;
    return matchSearch && matchCollege;
  });

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <GraduationCap className="w-7 h-7 mr-2 text-violet-600" />
            Trainers
          </h1>
          <p className="text-gray-600 mt-1">All trainers across colleges</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Add Trainer
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
        </div>
        <select
          value={collegeFilter}
          onChange={(e) => setCollegeFilter(e.target.value)}
          className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 bg-white min-w-[180px]"
        >
          <option value="all">All colleges</option>
          {colleges.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Trainer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">College</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Subjects</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Students</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                        <GraduationCap className="w-5 h-5 text-violet-600" />
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{t.name}</p>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Mail className="w-3.5 h-3.5 mr-1" />
                          {t.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 flex items-center">
                    <Building2 className="w-4 h-4 mr-1 text-gray-400" />
                    {t.college}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{t.subjects.join(', ')}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{t.students}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                      t.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
          Showing {filtered.length} of {trainers.length} trainers
        </div>
      </div>
    </div>
  );
};

export default SuperAdminTrainers;

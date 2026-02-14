import React, { useState } from 'react';
import { BookOpen, Plus, Search, Building2, Users } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const Programs = () => {
  const { programs } = useAppData();
  const [search, setSearch] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('all');
  const colleges = [...new Set(programs.map((p) => p.college))];
  const filtered = programs.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase());
    const matchCollege = collegeFilter === 'all' || p.college === collegeFilter;
    return matchSearch && matchCollege;
  });

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <BookOpen className="w-7 h-7 mr-2 text-violet-600" />
            Programs
          </h1>
          <p className="text-gray-600 mt-1">Academic programs and courses across colleges</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Add Program
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search programs..."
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((prog) => (
          <div
            key={prog.id}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-violet-600" />
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-800">
                {prog.status}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{prog.name}</h3>
            <p className="text-xs text-gray-500 mb-3">{prog.code}</p>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <Building2 className="w-4 h-4 mr-1.5 text-gray-400" />
              {prog.college}
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>{prog.duration}</span>
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1 text-gray-400" />
                {prog.enrolled} enrolled
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
              <button className="flex-1 py-2 text-sm font-medium text-violet-700 bg-violet-50 rounded-lg hover:bg-violet-100">
                Edit
              </button>
              <button className="flex-1 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-gray-600">
        Showing {filtered.length} of {programs.length} programs
      </div>
    </div>
  );
};

export default Programs;

import React, { useState } from 'react';
import { BookOpen, Plus, Search, User, Clock, BarChart3, Pencil, Trash2, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const InstituteCourses = () => {
  const { courses, departments, users, addCourse, updateCourse, deleteCourse } = useAppData();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [form, setForm] = useState({ title: '', code: '', department: 'CSE', instructor: '', enrolled: 0, duration: '12 weeks', status: 'active' });

  const depts = [...new Set(courses.map((c) => c.department))];
  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || c.department === deptFilter;
    return matchSearch && matchDept;
  });

  const trainerNames = users.filter((u) => u.role === 'trainer').map((u) => u.name);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', code: '', department: 'CSE', instructor: trainerNames[0] || '', enrolled: 0, duration: '12 weeks', status: 'active' });
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditing(course);
    setForm({ title: course.title, code: course.code, department: course.department, instructor: course.instructor, enrolled: course.enrolled, duration: course.duration, status: course.status });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      updateCourse(editing.id, form);
    } else {
      addCourse(form);
    }
    setModalOpen(false);
  };

  const handleDelete = (course) => {
    if (deleteConfirm === course.id) {
      deleteCourse(course.id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(course.id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <BookOpen className="w-7 h-7 mr-2 text-slate-600" />
            Courses
          </h1>
          <p className="text-gray-600 mt-1">Manage institute courses and enrollments</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Add Course
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
          />
        </div>
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 bg-white min-w-[160px]"
        >
          <option value="all">All departments</option>
          {depts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 bg-white rounded-xl border border-gray-200">
            <BookOpen className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">{search || deptFilter !== 'all' ? 'No courses match your filters.' : 'No courses yet. Add one to get started.'}</p>
          </div>
        ) : filtered.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-slate-600" />
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${course.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                {course.status}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{course.title}</h3>
            <p className="text-xs text-gray-500 mb-3">{course.code} · {course.department}</p>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <User className="w-4 h-4 mr-1.5 text-gray-400" />
              {course.instructor}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center">
                <BarChart3 className="w-4 h-4 mr-1 text-gray-400" />
                {course.enrolled} enrolled
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-gray-400" />
                {course.duration}
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
              <button onClick={() => openEdit(course)} className="flex-1 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200">
                Edit
              </button>
              <button
                onClick={() => handleDelete(course)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg ${deleteConfirm === course.id ? 'bg-red-100 text-red-700' : 'border border-slate-300 text-slate-700 hover:bg-slate-50'}`}
              >
                {deleteConfirm === course.id ? 'Confirm Delete' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
      {filtered.length > 0 && (
      <div className="mt-4 text-sm text-gray-600">
        Showing {filtered.length} of {courses.length} courses
      </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">{editing ? 'Edit Course' : 'Add Course'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Code</label>
                  <input
                    type="text"
                    required
                    value={form.code}
                    onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.code}>{d.code}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
                <input
                  type="text"
                  list="instructors"
                  value={form.instructor}
                  onChange={(e) => setForm((f) => ({ ...f, instructor: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                />
                <datalist id="instructors">
                  {trainerNames.map((n) => (
                    <option key={n} value={n} />
                  ))}
                </datalist>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Enrolled</label>
                  <input
                    type="number"
                    min={0}
                    value={form.enrolled}
                    onChange={(e) => setForm((f) => ({ ...f, enrolled: +e.target.value || 0 }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                    placeholder="12 weeks"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-800 font-medium">
                  {editing ? 'Save' : 'Add'}
                </button>
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstituteCourses;

import React, { useState } from 'react';
import { Bell, Send, CheckCircle, Info, AlertCircle, Users, Building2, Globe } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const Notifications = () => {
  const { notifications, addNotification, departments } = useAppData();
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    title: '',
    message: '',
    type: 'info',
    targetAudience: 'all',
    targetDepartment: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addNotification({
      title: form.title.trim(),
      message: form.message.trim() || form.title,
      type: form.type,
      targetAudience: form.targetAudience,
      targetDepartment: form.targetAudience === 'department' ? form.targetDepartment || null : null,
    });
    setSuccess('Notification sent successfully.');
    setForm({ title: '', message: '', type: 'info', targetAudience: 'all', targetDepartment: '' });
    setShowForm(false);
    setTimeout(() => setSuccess(''), 3000);
  };

  const targetLabel = (n) => {
    if (n.userId) return 'One user';
    if (n.targetAudience === 'all') return 'Everyone';
    if (n.targetAudience === 'students') return 'All students';
    if (n.targetAudience === 'department' && n.targetDepartment) return `Dept: ${n.targetDepartment}`;
    return 'Everyone';
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default: return <Bell className="w-5 h-5 text-slate-600" />;
    }
  };

  const sorted = [...(notifications || [])].sort((a, b) => new Date(b.time) - new Date(a.time));

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-8 h-8 text-slate-700" />
            Notifications
          </h1>
          <p className="text-slate-600 mt-1">Send and manage institute-wide notifications</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-600 font-medium"
        >
          <Send className="w-5 h-5" />
          Send notification
        </button>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 font-medium">
          {success}
        </div>
      )}

      {showForm && (
        <div className="mb-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">New notification</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Holiday notice"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Optional details"
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-500"
                >
                  <option value="info">Info</option>
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="default">Default</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Send to</label>
                <select
                  value={form.targetAudience}
                  onChange={(e) => setForm((f) => ({ ...f, targetAudience: e.target.value, targetDepartment: '' }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-500"
                >
                  <option value="all">Everyone</option>
                  <option value="students">All students</option>
                  <option value="department">Specific department</option>
                </select>
              </div>
            </div>
            {form.targetAudience === 'department' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                <select
                  value={form.targetDepartment}
                  onChange={(e) => setForm((f) => ({ ...f, targetDepartment: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-500"
                >
                  <option value="">Select department</option>
                  {(departments || []).map((d) => (
                    <option key={d.id} value={d.code}>{d.name} ({d.code})</option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-600 font-medium"
              >
                Send
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <h2 className="px-6 py-4 border-b border-slate-100 font-semibold text-slate-900">Sent notifications</h2>
        <div className="divide-y divide-slate-100">
          {sorted.length === 0 ? (
            <div className="px-6 py-12 text-center text-slate-500">
              <Bell className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>No notifications sent yet. Use “Send notification” to notify users.</p>
            </div>
          ) : (
            sorted.map((n) => (
              <div key={n.id} className="px-6 py-4 flex items-start gap-4">
                <div className="flex-shrink-0 mt-0.5">{getIcon(n.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{n.title}</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {n.targetAudience === 'all' && <Globe className="w-3.5 h-3.5" />}
                      {n.targetAudience === 'students' && <Users className="w-3.5 h-3.5" />}
                      {n.targetAudience === 'department' && <Building2 className="w-3.5 h-3.5" />}
                      {targetLabel(n)}
                    </span>
                  </div>
                  {n.message && <p className="text-sm text-slate-600 mt-1">{n.message}</p>}
                  <p className="text-xs text-slate-400 mt-2">{dateUtils.getRelativeTime(n.time)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;

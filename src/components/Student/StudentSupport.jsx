import React, { useState } from 'react';
import { HelpCircle, Plus, MessageSquare, Clock, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const StudentSupport = () => {
  const { user } = useAuth();
  const { supportTickets, addSupportTicket } = useAppData();
  const [modalOpen, setModalOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [submitted, setSubmitted] = useState(false);

  const myTickets = supportTickets.filter((t) => t.userId === String(user?.id) || t.userEmail === user?.email);

  const handleSubmit = (e) => {
    e.preventDefault();
    addSupportTicket({
      subject,
      description,
      priority,
      userId: String(user?.id),
      userEmail: user?.email || '',
      userName: user?.name || 'Student',
    });
    setSubject('');
    setDescription('');
    setPriority('medium');
    setModalOpen(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const statusBadge = (status) => {
    const classes = {
      open: 'bg-amber-100 text-amber-800',
      in_progress: 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-600',
    };
    return <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${classes[status] || classes.open}`}>{status.replace('_', ' ')}</span>;
  };

  const priorityBadge = (p) => {
    const classes = { high: 'text-red-600', medium: 'text-amber-600', low: 'text-gray-600' };
    return <span className={`text-xs font-medium ${classes[p] || classes.medium}`}>{p}</span>;
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <HelpCircle className="w-7 h-7 mr-2 text-green-600" />
            Support / Help
          </h1>
          <p className="text-gray-600 mt-1">Create a ticket or view your support requests</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Ticket
        </button>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center text-green-800">
          <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          <span>Your support ticket has been submitted. We will get back to you soon.</span>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-green-600" />
            My Tickets
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {myTickets.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No support tickets yet.</p>
              <p className="text-sm mt-1">Click &quot;New Ticket&quot; to get help.</p>
            </div>
          ) : (
            myTickets.map((ticket) => (
              <div key={ticket.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{ticket.subject}</h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{ticket.description}</p>
                    <p className="text-xs text-gray-500 mt-2 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {dateUtils.getRelativeTime(ticket.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {priorityBadge(ticket.priority)}
                    {statusBadge(ticket.status)}
                  </div>
                </div>
                {ticket.replies && ticket.replies.length > 0 && (
                  <div className="mt-4 pl-4 border-l-2 border-green-200">
                    <p className="text-xs font-medium text-gray-500 mb-1">Support reply:</p>
                    <p className="text-sm text-gray-700">{ticket.replies[ticket.replies.length - 1].text}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">New Support Ticket</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of your issue"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your issue in detail..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
                  Submit Ticket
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

export default StudentSupport;

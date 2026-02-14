import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquare, Send, User, Clock, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const SupportTickets = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const ticketIdParam = searchParams.get('id');
  const statusParam = searchParams.get('status') || 'all';

  const { supportTickets, updateSupportTicket, addTicketReply } = useAppData();
  const [replyText, setReplyText] = useState('');
  const [selectedId, setSelectedId] = useState(ticketIdParam ? Number(ticketIdParam) : null);
  const [statusFilter, setStatusFilter] = useState(statusParam);

  useEffect(() => {
    setStatusFilter(statusParam);
  }, [statusParam]);

  const filtered = statusFilter === 'all'
    ? supportTickets
    : supportTickets.filter((t) => t.status === statusFilter);

  const selected = supportTickets.find((t) => t.id === selectedId);

  const handleStatusChange = (id, status) => {
    updateSupportTicket(id, { status });
  };

  const handleReply = (e) => {
    e.preventDefault();
    if (!selectedId || !replyText.trim()) return;
    addTicketReply(selectedId, { from: 'support', text: replyText.trim() });
    setReplyText('');
    updateSupportTicket(selectedId, { status: 'in_progress' });
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <MessageSquare className="w-7 h-7 mr-2 text-amber-600" />
          Support Tickets
        </h1>
        <p className="text-gray-600 mt-1">View and respond to all tickets</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className={`lg:w-96 flex-shrink-0 ${selected ? 'lg:border-r lg:pr-6' : ''}`}>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-gray-200 flex gap-2 flex-wrap">
              {['all', 'open', 'in_progress', 'resolved'].map((s) => (
                <button
                  key={s}
                  onClick={() => { setStatusFilter(s); setSearchParams(s === 'all' ? {} : { status: s }); setSelectedId(null); }}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium ${statusFilter === s ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {s.replace('_', ' ')}
                </button>
              ))}
            </div>
            <ul className="max-h-[60vh] overflow-y-auto">
              {filtered.map((t) => (
                <li
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${selectedId === t.id ? 'bg-amber-50' : 'hover:bg-gray-50'}`}
                >
                  <p className="font-medium text-gray-900 truncate">{t.subject}</p>
                  <p className="text-xs text-gray-500 mt-1">{t.userName}</p>
                  <p className="text-xs text-gray-500">{dateUtils.getRelativeTime(t.createdAt)}</p>
                  <span className={`inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded ${t.status === 'open' ? 'bg-amber-100 text-amber-800' : t.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                </li>
              ))}
            </ul>
            {filtered.length === 0 && (
              <div className="p-6 text-center text-gray-500">No tickets.</div>
            )}
          </div>
        </div>

        {selected ? (
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-200 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{selected.subject}</h2>
                <p className="text-sm text-gray-500 mt-1 flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {selected.userName} · {selected.userEmail}
                </p>
                <p className="text-xs text-gray-500 mt-1 flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {dateUtils.formatDateTime(selected.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={selected.status}
                  onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
                <button onClick={() => setSelectedId(null)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="p-4 bg-gray-50 rounded-lg mb-4">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{selected.description}</p>
              </div>
              {(selected.replies || []).map((r) => (
                <div key={r.id} className={`p-4 rounded-lg mb-3 ${r.from === 'support' ? 'bg-amber-50 border border-amber-200 ml-4' : 'bg-gray-50 mr-4'}`}>
                  <p className="text-xs font-medium text-gray-500 mb-1">{r.from === 'support' ? 'Support' : selected.userName}</p>
                  <p className="text-sm text-gray-800">{r.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{dateUtils.getRelativeTime(r.createdAt)}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleReply} className="p-4 border-t border-gray-200 flex gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button type="submit" disabled={!replyText.trim()} className="px-4 py-2.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-medium disabled:opacity-50 flex items-center">
                <Send className="w-5 h-5 mr-1" />
                Reply
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white rounded-xl border border-gray-200 text-gray-500">
            Select a ticket to view and reply
          </div>
        )}
      </div>
    </div>
  );
};

export default SupportTickets;

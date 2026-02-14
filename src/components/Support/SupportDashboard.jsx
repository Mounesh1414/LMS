import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const SupportDashboard = () => {
  const navigate = useNavigate();
  const { supportTickets } = useAppData();

  const open = supportTickets.filter((t) => t.status === 'open').length;
  const inProgress = supportTickets.filter((t) => t.status === 'in_progress').length;
  const resolved = supportTickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length;

  const stats = [
    { label: 'Open', value: open, icon: AlertCircle, color: 'bg-amber-500', path: '/support/tickets?status=open' },
    { label: 'In Progress', value: inProgress, icon: Clock, color: 'bg-blue-500', path: '/support/tickets?status=in_progress' },
    { label: 'Resolved', value: resolved, icon: CheckCircle, color: 'bg-green-500', path: '/support/tickets?status=resolved' },
    { label: 'Total Tickets', value: supportTickets.length, icon: MessageSquare, color: 'bg-slate-600', path: '/support/tickets' },
  ];

  const recent = supportTickets.slice(0, 5);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Support Dashboard</h1>
        <p className="text-gray-600">Manage and respond to support tickets</p>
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
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Tickets</h2>
        {recent.length === 0 ? (
          <p className="text-gray-500">No tickets yet.</p>
        ) : (
          <ul className="space-y-3">
            {recent.map((t) => (
              <li
                key={t.id}
                onClick={() => navigate(`/support/tickets?id=${t.id}`)}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer flex justify-between items-start"
              >
                <div>
                  <p className="font-medium text-gray-900">{t.subject}</p>
                  <p className="text-sm text-gray-500">{t.userName} · {t.userEmail}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  t.status === 'open' ? 'bg-amber-100 text-amber-800' :
                  t.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {t.status.replace('_', ' ')}
                </span>
              </li>
            ))}
          </ul>
        )}
        <button onClick={() => navigate('/support/tickets')} className="mt-4 text-amber-600 hover:text-amber-700 font-medium text-sm">
          View all tickets →
        </button>
      </div>
    </div>
  );
};

export default SupportDashboard;

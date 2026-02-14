import React from 'react';
import { AlertCircle, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { dateUtils } from '../../utils/helpers';

const StudentAnnouncements = () => {
  const { announcements } = useAppData();

  const getPriorityConfig = (priority) => {
    const config = {
      info: { icon: Info, bg: 'bg-blue-50 border-blue-200', iconColor: 'text-blue-600' },
      warning: { icon: AlertTriangle, bg: 'bg-amber-50 border-amber-200', iconColor: 'text-amber-600' },
      success: { icon: CheckCircle, bg: 'bg-green-50 border-green-200', iconColor: 'text-green-600' },
    };
    return config[priority] || config.info;
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <AlertCircle className="w-8 h-8 mr-2 text-green-600" />
          Announcements
        </h1>
        <p className="text-gray-600">Institute and course announcements</p>
      </div>

      <div className="space-y-4">
        {announcements.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No announcements at the moment.</p>
          </div>
        ) : (
          announcements.map((a) => {
            const config = getPriorityConfig(a.priority);
            const Icon = config.icon;
            return (
              <div
                key={a.id}
                className={`rounded-xl border p-5 ${config.bg}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex-shrink-0 mt-0.5 ${config.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">{a.title}</h3>
                    <p className="text-sm text-gray-700 mt-2">{a.message}</p>
                    <p className="text-xs text-gray-500 mt-3">{dateUtils.getRelativeTime(a.time)}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StudentAnnouncements;

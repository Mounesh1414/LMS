import React from 'react';
import { Bell, CheckCircle, Info, AlertCircle, CheckCheck } from 'lucide-react';
import { useAppData, getNotificationsForUser, isNotificationUnreadForUser } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { dateUtils } from '../../utils/helpers';

const StudentNotifications = () => {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppData();
  const userId = String(user?.id || user?.userId || '');
  const myNotifications = getNotificationsForUser(notifications, user);
  const unreadCount = myNotifications.filter((n) => isNotificationUnreadForUser(n, userId)).length;

  const handleMarkRead = (id) => {
    markNotificationRead(id, userId);
  };

  const handleMarkAllRead = () => {
    markAllNotificationsRead(userId);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getBgClass = (type) => {
    switch (type) {
      case 'success': return 'bg-green-50 border-green-200';
      case 'info': return 'bg-blue-50 border-blue-200';
      case 'warning': return 'bg-amber-50 border-amber-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Bell className="w-8 h-8 mr-2 text-green-600" />
            Notifications
          </h1>
          <p className="text-gray-600">Stay updated with course and institute announcements</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            <CheckCheck className="w-5 h-5" />
            Mark all as read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {myNotifications.map((n) => {
          const unread = isNotificationUnreadForUser(n, userId);
          return (
            <div
              key={n.id}
              onClick={() => unread && handleMarkRead(n.id)}
              className={`rounded-xl border p-4 cursor-pointer transition-colors ${getBgClass(n.type)} ${unread ? 'ring-2 ring-green-200' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">{getIcon(n.type)}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{n.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{dateUtils.getRelativeTime(n.time)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {myNotifications.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
          <Bell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No notifications yet.</p>
        </div>
      )}
    </div>
  );
};

export default StudentNotifications;

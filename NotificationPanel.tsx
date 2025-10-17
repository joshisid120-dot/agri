import React from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, Clock, Home } from 'lucide-react';

interface NotificationPanelProps {
  language: string;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ language }) => {
  const translations = {
    en: {
      title: 'Notifications',
      markAllRead: 'Mark All Read',
      now: 'just now',
      minutes: 'min ago',
      hours: 'hours ago',
      days: 'days ago'
    },
    hi: {
      title: 'सूचनाएं',
      markAllRead: 'सभी को पढ़ा हुआ चिह्नित करें',
      now: 'अभी',
      minutes: 'मिनट पहले',
      hours: 'घंटे पहले',
      days: 'दिन पहले'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const notifications = [
    {
      type: 'alert',
      title: 'High pest risk detected',
      description: 'Field C shows increased aphid activity. Consider treatment.',
      time: '5 min ago',
      icon: AlertTriangle,
      color: 'red',
      unread: true
    },
    {
      type: 'info',
      title: 'Irrigation scheduled',
      description: 'Field A irrigation will start tomorrow at 6:00 AM.',
      time: '1 hour ago',
      icon: Info,
      color: 'blue',
      unread: true
    },
    {
      type: 'success',
      title: 'Report generated',
      description: 'Monthly crop health report is ready for download.',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'green',
      unread: false
    },
    {
      type: 'info',
      title: 'Weather update',
      description: 'Rain expected tomorrow. Adjust irrigation plans.',
      time: '1 day ago',
      icon: Clock,
      color: 'blue',
      unread: false
    }
  ];

  const getNotificationStyle = (color: string, unread: boolean) => {
    const baseStyle = unread ? 'border-l-4' : 'border-l-4 border-l-transparent';
    const colors = {
      red: `${baseStyle} ${unread ? 'border-l-red-500 bg-red-50' : 'bg-gray-50'}`,
      blue: `${baseStyle} ${unread ? 'border-l-blue-500 bg-blue-50' : 'bg-gray-50'}`,
      green: `${baseStyle} ${unread ? 'border-l-green-500 bg-green-50' : 'bg-gray-50'}`
    };
    return colors[color as keyof typeof colors] || `${baseStyle} bg-gray-50`;
  };

  const getIconStyle = (color: string) => {
    const colors = {
      red: 'text-red-600 bg-red-100',
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100'
    };
    return colors[color as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="fixed top-16 right-8 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-green-200 p-4 animate-fade-in flex flex-col" style={{ minHeight: '8rem', maxHeight: '24rem' }}>
      {/* Popup Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <div className="bg-orange-600 rounded-full p-2 mr-2 relative">
            <Bell className="text-white" size={18} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              2
            </span>
          </div>
          <h3 className="text-lg font-semibold text-green-800">
            {t.title}
          </h3>
        </div>
        <button className="text-green-600 hover:text-green-800 text-xs font-medium transition-colors duration-200">
          {t.markAllRead}
        </button>
      </div>
      {/* Notifications List */}
      <div className="space-y-2 overflow-y-auto flex-1 pr-1">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <div
              key={index}
              className={`p-3 rounded-lg cursor-pointer hover:shadow-md transition-all duration-200 flex items-start ${getNotificationStyle(notification.color, notification.unread)}`}
            >
              <div className={`p-1.5 rounded-full mr-2 ${getIconStyle(notification.color)}`}>
                <Icon size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h4 className={`text-xs font-semibold text-gray-800 ${notification.unread ? 'font-bold' : ''}`}>{notification.title}</h4>
                  {notification.unread && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full ml-2 mt-1"></div>
                  )}
                </div>
                <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                  {notification.description}
                </p>
                <div className="text-[10px] text-gray-400 mt-1">
                  {notification.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
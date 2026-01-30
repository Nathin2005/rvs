import React from 'react';
import { X, Bell, AlertCircle, Info, CheckCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  // Mock notifications data
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'warning',
      title: 'Attendance Alert',
      message: 'Your attendance in Mathematics is below 75%. Current: 72%',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'info',
      title: 'Fee Reminder',
      message: 'Semester fee payment due in 5 days. Amount: ₹25,000',
      timestamp: '1 day ago',
      read: false,
    },
    {
      id: '3',
      type: 'success',
      title: 'Results Published',
      message: 'Mid-term examination results are now available',
      timestamp: '2 days ago',
      read: true,
    },
    {
      id: '4',
      type: 'info',
      title: 'Profile Update',
      message: 'Please update your contact information',
      timestamp: '3 days ago',
      read: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'border-l-yellow-500';
      case 'success':
        return 'border-l-green-500';
      case 'error':
        return 'border-l-red-500';
      default:
        return 'border-l-blue-500';
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Panel */}
      <div className={`
        fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200">
          <div className="flex items-center">
            <Bell className="w-5 h-5 text-secondary-600 mr-2" />
            <h2 className="text-lg font-semibold text-secondary-900">Notifications</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-secondary-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-secondary-500">
              <Bell className="w-12 h-12 mb-4 opacity-50" />
              <p>No notifications</p>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`
                    p-4 border-l-4 rounded-r-lg bg-white shadow-sm border border-secondary-200
                    ${getBorderColor(notification.type)}
                    ${!notification.read ? 'bg-blue-50' : ''}
                  `}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-3 mt-0.5">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm font-medium text-secondary-900">
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-secondary-600 mb-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-secondary-400">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-secondary-200">
          <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium">
            Mark all as read
          </button>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;
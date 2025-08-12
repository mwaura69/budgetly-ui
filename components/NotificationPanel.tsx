'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';
import { useNotifications } from '@/contexts/NotificationContext';

export default function NotificationPanel() {
  const { notifications, removeNotification } = useNotifications();

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return AlertTriangle;
      case 'info':
        return Info;
      case 'success':
        return CheckCircle;
      case 'error':
        return XCircle;
      default:
        return Info;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'from-orange-500 to-yellow-500';
      case 'info':
        return 'from-blue-500 to-indigo-500';
      case 'success':
        return 'from-emerald-500 to-green-500';
      case 'error':
        return 'from-red-500 to-pink-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="fixed top-4 right-4 z-50 w-80 max-w-sm">
      <AnimatePresence>
        {notifications.slice(0, 3).map((notification) => {
          const Icon = getIcon(notification.type);
          const colorClass = getColor(notification.type);
          
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 300, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              className="mb-3 bg-white/90 backdrop-blur-lg rounded-xl border border-white/40 shadow-lg overflow-hidden"
            >
              <div className={`h-1 bg-gradient-to-r ${colorClass}`} />
              <div className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${colorClass}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {formatTime(notification.timestamp)}
                    </p>
                  </div>
                  <motion.button
                    onClick={() => removeNotification(notification.id)}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
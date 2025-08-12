'use client';

import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Upload,
  PiggyBank,
  BarChart3,
  Settings,
  Bell,
  User,
  LogOut
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNotifications } from '@/contexts/NotificationContext';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const { t } = useLanguage();
  const { user, setShowAuthModal, signOut } = useAuth();
  const { notifications } = useNotifications();

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { id: 'upload', icon: Upload, label: t('upload') },
    { id: 'budget', icon: PiggyBank, label: t('budget') },
    { id: 'analytics', icon: BarChart3, label: t('analytics') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ];

  return (
      <nav className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {navItems.map((item, index) => (
                <motion.button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                        activeTab === item.id
                            ? 'text-white shadow-lg'
                            : 'text-gray-600 hover:text-gray-800 hover:bg-white/20'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                  {activeTab === item.id && (
                      <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-xl"
                          layoutId="activeTab"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                  )}
                  <span className="relative flex items-center space-x-2">
                <item.icon className="w-5 h-5" />
                <span className="hidden sm:inline">{item.label}</span>
              </span>
                </motion.button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <motion.button
                className="relative p-3 rounded-xl text-gray-600 hover:text-gray-800 hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                  <motion.span
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                  >
                    {notifications.length}
                  </motion.span>
              )}
            </motion.button>

            {user ? (
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2 bg-white/20 rounded-xl px-3 py-2">
                    {user.avatar && (
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-6 h-6 rounded-full"
                        />
                    )}
                    <span className="text-sm font-medium text-gray-700 hidden sm:inline">
                  {user.name}
                </span>
                  </div>
                  <motion.button
                      onClick={signOut}
                      className="p-3 rounded-xl text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Sign Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </motion.button>
                </div>
            ) : (
                <motion.button
                    onClick={() => setShowAuthModal(true)}
                    className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Sign In</span>
                </motion.button>
            )}
          </div>
        </div>
      </nav>
  );
}
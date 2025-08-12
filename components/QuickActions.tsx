'use client';

import { motion } from 'framer-motion';
import { Upload, Plus, BarChart3, Settings } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      title: 'Upload Receipt',
      description: 'Scan and categorize expenses',
      icon: Upload,
      color: 'from-blue-500 to-blue-600',
      action: () => console.log('Upload receipt'),
    },
    {
      title: 'Add Expense',
      description: 'Manually add an expense',
      icon: Plus,
      color: 'from-emerald-500 to-emerald-600',
      action: () => console.log('Add expense'),
    },
    {
      title: 'View Analytics',
      description: 'Detailed spending insights',
      icon: BarChart3,
      color: 'from-purple-500 to-purple-600',
      action: () => console.log('View analytics'),
    },
    {
      title: 'Budget Settings',
      description: 'Adjust your budget categories',
      icon: Settings,
      color: 'from-orange-500 to-orange-600',
      action: () => console.log('Budget settings'),
    },
  ];

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <motion.button
            key={action.title}
            onClick={action.action}
            className="p-4 bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 hover:bg-white/40 transition-all duration-300 text-left"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color}`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{action.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{action.description}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
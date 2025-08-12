'use client';

import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBudget } from '@/contexts/BudgetContext';
import BudgetCard from './BudgetCard';
import QuickActions from './QuickActions';
import SpendingChart from './SpendingChart';

export default function Dashboard() {
  const { t } = useLanguage();
  const { getTotalBudget, getTotalSpent, getRemaining, categories, income } = useBudget();

  const totalBudget = getTotalBudget();
  const totalSpent = getTotalSpent();
  const remaining = getRemaining();
  const spentPercentage = (totalSpent / totalBudget) * 100;

  const stats = [
    {
      title: t('totalBudget'),
      value: `$${totalBudget.toLocaleString()}`,
      icon: DollarSign,
      color: 'from-blue-500 to-blue-600',
      change: '+2.5%',
      trend: 'up',
    },
    {
      title: t('totalSpent'),
      value: `$${totalSpent.toLocaleString()}`,
      icon: TrendingDown,
      color: 'from-red-500 to-red-600',
      change: `${spentPercentage.toFixed(1)}%`,
      trend: 'down',
    },
    {
      title: t('remaining'),
      value: `$${remaining.toLocaleString()}`,
      icon: TrendingUp,
      color: 'from-emerald-500 to-emerald-600',
      change: `${((remaining / income) * 100).toFixed(1)}%`,
      trend: 'up',
    },
  ];

  return (
      <div className="space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
              <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-6 hover:bg-white/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                      {stat.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 text-emerald-600 ml-1" />
                      ) : (
                          <TrendingDown className="w-4 h-4 text-red-600 ml-1" />
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
          ))}
        </div>

        {/* Budget Categories */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Budget Categories</h2>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-orange-600 font-medium">2 categories over budget</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category, index) => (
                <BudgetCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Spending Chart */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
          >
            <SpendingChart />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
          >
            <QuickActions />
          </motion.div>
        </div>
      </div>
  );
}
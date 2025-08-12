'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Calendar, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBudget } from '@/contexts/BudgetContext';

const dailyData = [
  { day: 'Mon', amount: 45, budget: 50 },
  { day: 'Tue', amount: 78, budget: 50 },
  { day: 'Wed', amount: 32, budget: 50 },
  { day: 'Thu', amount: 91, budget: 50 },
  { day: 'Fri', amount: 56, budget: 50 },
  { day: 'Sat', amount: 123, budget: 80 },
  { day: 'Sun', amount: 67, budget: 80 },
];

const monthlyTrend = [
  { month: 'Jan', spending: 2100, income: 5000 },
  { month: 'Feb', spending: 2300, income: 5000 },
  { month: 'Mar', spending: 1950, income: 5000 },
  { month: 'Apr', spending: 2150, income: 5000 },
  { month: 'May', spending: 2200, income: 5000 },
  { month: 'Jun', spending: 2050, income: 5000 },
];

export default function Analytics() {
  const { t } = useLanguage();
  const { categories, getTotalSpent, getTotalBudget } = useBudget();

  const pieData = categories.map(cat => ({
    name: cat.name,
    value: cat.spent,
    color: cat.color,
  }));

  const insights = [
    {
      title: 'Top Spending Category',
      value: categories.reduce((max, cat) => cat.spent > max.spent ? cat : max, categories[0])?.name || 'N/A',
      change: '+15%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-red-600',
    },
    {
      title: 'Best Performing Category',
      value: categories.reduce((min, cat) => 
        (cat.spent / cat.budget) < (min.spent / min.budget) ? cat : min, categories[0]
      )?.name || 'N/A',
      change: '-8%',
      trend: 'down',
      icon: TrendingDown,
      color: 'text-emerald-600',
    },
    {
      title: 'Average Daily Spend',
      value: `$${(getTotalSpent() / 30).toFixed(0)}`,
      change: '+3%',
      trend: 'up',
      icon: Calendar,
      color: 'text-blue-600',
    },
    {
      title: 'Budget Efficiency',
      value: `${((getTotalSpent() / getTotalBudget()) * 100).toFixed(0)}%`,
      change: '5%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-8"
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('analytics')}</h1>
        <p className="text-gray-600 mb-8">Detailed insights into your spending patterns and financial health</p>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <insight.icon className={`w-8 h-8 ${insight.color}`} />
                <span className={`text-sm font-medium ${
                  insight.trend === 'up' ? 'text-red-600' : 'text-emerald-600'
                }`}>
                  {insight.change}
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">{insight.title}</h3>
              <p className="text-xl font-bold text-gray-900">{insight.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Spending vs Budget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('dailySpending')} vs Budget</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Bar dataKey="budget" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="amount" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Category Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('categoryBreakdown')}</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Spending Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  strokeDasharray="5 5"
                />
                <Line 
                  type="monotone" 
                  dataKey="spending" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
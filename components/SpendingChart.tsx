'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';

const data = [
  { day: 'Mon', amount: 45 },
  { day: 'Tue', amount: 78 },
  { day: 'Wed', amount: 32 },
  { day: 'Thu', amount: 91 },
  { day: 'Fri', amount: 56 },
  { day: 'Sat', amount: 123 },
  { day: 'Sun', amount: 67 },
];

export default function SpendingChart() {
  const { t } = useLanguage();

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{t('dailySpending')}</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="day" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar 
              dataKey="amount" 
              fill="url(#colorGradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
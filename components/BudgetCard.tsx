'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface BudgetCategory {
  id: string;
  name: string;
  budget: number;
  spent: number;
  color: string;
}

interface BudgetCardProps {
  category: BudgetCategory;
  index: number;
}

export default function BudgetCard({ category, index }: BudgetCardProps) {
  const percentage = (category.spent / category.budget) * 100;
  const isOverBudget = percentage > 100;
  const remaining = category.budget - category.spent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-4 hover:bg-white/40 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">{category.name}</h3>
        <div 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: category.color }}
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Spent</span>
          <span className="font-medium">${category.spent}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Budget</span>
          <span className="font-medium">${category.budget}</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <motion.div
            className={`h-2 rounded-full ${
              isOverBudget ? 'bg-red-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            transition={{ duration: 1, delay: index * 0.1 }}
          />
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <span className={`text-sm font-medium ${
            isOverBudget ? 'text-red-600' : 'text-emerald-600'
          }`}>
            {percentage.toFixed(1)}% used
          </span>
          <div className="flex items-center">
            {isOverBudget ? (
              <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-emerald-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${
              isOverBudget ? 'text-red-600' : 'text-emerald-600'
            }`}>
              ${Math.abs(remaining)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BudgetCategory {
  id: string;
  name: string;
  budget: number;
  spent: number;
  color: string;
}

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  receiptUrl?: string;
}

interface BudgetContextType {
  income: number;
  setIncome: (income: number) => void;
  categories: BudgetCategory[];
  addCategory: (category: Omit<BudgetCategory, 'id' | 'spent'>) => void;
  updateCategory: (id: string, updates: Partial<BudgetCategory>) => void;
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  getTotalBudget: () => number;
  getTotalSpent: () => number;
  getRemaining: () => number;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [income, setIncome] = useState(5000);
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { id: '1', name: 'Food', budget: 800, spent: 650, color: '#EF4444' },
    { id: '2', name: 'Transport', budget: 300, spent: 180, color: '#3B82F6' },
    { id: '3', name: 'Utilities', budget: 500, spent: 450, color: '#10B981' },
    { id: '4', name: 'Entertainment', budget: 200, spent: 120, color: '#F59E0B' },
    { id: '5', name: 'Shopping', budget: 400, spent: 320, color: '#8B5CF6' },
  ]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addCategory = (category: Omit<BudgetCategory, 'id' | 'spent'>) => {
    const newCategory: BudgetCategory = {
      ...category,
      id: Date.now().toString(),
      spent: 0,
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const updateCategory = (id: string, updates: Partial<BudgetCategory>) => {
    setCategories(prev => 
      prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat)
    );
  };

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses(prev => [...prev, newExpense]);
    
    // Update category spent amount
    setCategories(prev =>
      prev.map(cat =>
        cat.name.toLowerCase() === expense.category.toLowerCase()
          ? { ...cat, spent: cat.spent + expense.amount }
          : cat
      )
    );
  };

  const getTotalBudget = () => categories.reduce((sum, cat) => sum + cat.budget, 0);
  const getTotalSpent = () => categories.reduce((sum, cat) => sum + cat.spent, 0);
  const getRemaining = () => getTotalBudget() - getTotalSpent();

  return (
    <BudgetContext.Provider value={{
      income,
      setIncome,
      categories,
      addCategory,
      updateCategory,
      expenses,
      addExpense,
      getTotalBudget,
      getTotalSpent,
      getRemaining,
    }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
}
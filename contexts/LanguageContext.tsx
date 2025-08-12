'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'sw';

interface Translations {
  [key: string]: {
    en: string;
    sw: string;
  };
}

const translations: Translations = {
  dashboard: { en: 'Dashboard', sw: 'Dashibodi' },
  upload: { en: 'Upload Receipt', sw: 'Pakia Risiti' },
  budget: { en: 'Budget Setup', sw: 'Mpango Bajeti' },
  analytics: { en: 'Analytics', sw: 'Uchambuzi' },
  settings: { en: 'Settings', sw: 'Mipangilio' },
  totalBudget: { en: 'Total Budget', sw: 'Jumla ya Bajeti' },
  totalSpent: { en: 'Total Spent', sw: 'Jumla Iliyotumika' },
  remaining: { en: 'Remaining', sw: 'Iliyobaki' },
  monthlyIncome: { en: 'Monthly Income', sw: 'Mapato ya Mwezi' },
  addCategory: { en: 'Add Category', sw: 'Ongeza Jamii' },
  categoryName: { en: 'Category Name', sw: 'Jina la Jamii' },
  budgetAmount: { en: 'Budget Amount', sw: 'Kiasi cha Bajeti' },
  dailySpending: { en: 'Daily Spending', sw: 'Matumizi ya Kila Siku' },
  categoryBreakdown: { en: 'Category Breakdown', sw: 'Mgawanyo wa Makundi' },
  uploadReceipts: { en: 'Upload Your Receipts', sw: 'Pakia Risiti Zako' },
  dragDrop: { en: 'Drag & drop files here, or click to select', sw: 'Buruta na udondoshe faili hapa, au bofya kuchagua' },
  processingReceipt: { en: 'Processing receipt...', sw: 'Inachakata risiti...' },
  receiptProcessed: { en: 'Receipt processed successfully!', sw: 'Risiti imechakatwa kikamilifu!' },
  overBudget: { en: 'over budget this week', sw: 'zaidi ya bajeti wiki hii' },
  language: { en: 'Language', sw: 'Lugha' },
  english: { en: 'English', sw: 'Kiingereza' },
  swahili: { en: 'Swahili', sw: 'Kiswahili' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
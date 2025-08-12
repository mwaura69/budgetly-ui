'use client';

import { useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import Dashboard from '@/components/Dashboard';
import ReceiptUpload from '@/components/ReceiptUpload';
import BudgetSetup from '@/components/BudgetSetup';
import Analytics from '@/components/Analytics';
import Settings from '@/components/Settings';
import Navigation from '@/components/Navigation';
import AuthModal from '@/components/AuthModal';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { BudgetProvider } from '@/contexts/BudgetContext';
import { NotificationProvider } from '@/contexts/NotificationContext';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'upload':
        return <ReceiptUpload />;
      case 'budget':
        return <BudgetSetup />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
      <AuthProvider>
        <LanguageProvider>
          <BudgetProvider>
            <NotificationProvider>
              <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
                <div className="container mx-auto px-4 py-6">
                  <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
                  <main className="mt-6">
                    {renderContent()}
                  </main>
                </div>
              </div>
              <AuthModal />
            </NotificationProvider>
          </BudgetProvider>
        </LanguageProvider>
      </AuthProvider>
  );
}
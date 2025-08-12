'use client';

import { motion } from 'framer-motion';
import { Globe, Bell, Shield, Download, Trash2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Settings() {
  const { t, language, setLanguage } = useLanguage();

  const settingsSections = [
    {
      title: 'Language & Region',
      icon: Globe,
      items: [
        {
          label: t('language'),
          type: 'select',
          value: language,
          options: [
            { value: 'en', label: t('english') },
            { value: 'sw', label: t('swahili') },
          ],
          onChange: (value: string) => setLanguage(value as 'en' | 'sw'),
        },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          label: 'Budget Alerts',
          type: 'toggle',
          value: true,
          onChange: (value: boolean) => console.log('Budget alerts:', value),
        },
        {
          label: 'Spending Reminders',
          type: 'toggle',
          value: true,
          onChange: (value: boolean) => console.log('Spending reminders:', value),
        },
        {
          label: 'Weekly Reports',
          type: 'toggle',
          value: false,
          onChange: (value: boolean) => console.log('Weekly reports:', value),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      items: [
        {
          label: 'Data Encryption',
          type: 'toggle',
          value: true,
          onChange: (value: boolean) => console.log('Data encryption:', value),
        },
        {
          label: 'Biometric Authentication',
          type: 'toggle',
          value: false,
          onChange: (value: boolean) => console.log('Biometric auth:', value),
        },
      ],
    },
    {
      title: 'Data Management',
      icon: Download,
      items: [
        {
          label: 'Export Data',
          type: 'button',
          action: () => console.log('Export data'),
        },
        {
          label: 'Clear Cache',
          type: 'button',
          action: () => console.log('Clear cache'),
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-8"
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('settings')}</h1>
        <p className="text-gray-600 mb-8">Customize your experience and manage your preferences</p>

        <div className="space-y-8">
          {settingsSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-6"
            >
              <div className="flex items-center space-x-3 mb-6">
                <section.icon className="w-6 h-6 text-gray-700" />
                <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div key={item.label} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium text-gray-900">{item.label}</p>
                    </div>

                    <div>
                      {item.type === 'toggle' && (
                        <motion.button
                          onClick={() => item.onChange(!item.value)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                            item.value ? 'bg-emerald-500' : 'bg-gray-300'
                          }`}
                          whileTap={{ scale: 0.95 }}
                        >
                          <motion.span
                            className="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-300"
                            animate={{ x: item.value ? 24 : 4 }}
                          />
                        </motion.button>
                      )}

                      {item.type === 'select' && (
                        <select
                          value={item.value}
                          onChange={(e) => item.onChange(e.target.value)}
                          className="bg-white/50 border border-white/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        >
                          {item.options?.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}

                      {item.type === 'button' && (
                        <motion.button
                          onClick={item.action}
                          className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors duration-200"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {item.label}
                        </motion.button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-red-50/50 backdrop-blur-sm rounded-xl border border-red-200/60 p-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Trash2 className="w-6 h-6 text-red-600" />
              <h2 className="text-lg font-semibold text-red-900">Danger Zone</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-red-900">Delete All Data</p>
                  <p className="text-sm text-red-700">This action cannot be undone</p>
                </div>
                <motion.button
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Delete Data
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
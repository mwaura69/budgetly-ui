'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Image, X, CheckCircle, Loader } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBudget } from '@/contexts/BudgetContext';
import { useNotifications } from '@/contexts/NotificationContext';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  extractedData?: {
    amount: number;
    merchant: string;
    category: string;
    date: string;
    items: Array<{ name: string; price: number }>;
  };
}

export default function ReceiptUpload() {
  const { t } = useLanguage();
  const { addExpense, categories } = useBudget();
  const { addNotification } = useNotifications();
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    files.forEach((file) => {
      if (file.type.startsWith('image/') || file.type === 'application/pdf') {
        const newFile: UploadedFile = {
          id: Date.now().toString() + Math.random().toString(36),
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          status: 'uploading',
        };
        
        setUploadedFiles(prev => [...prev, newFile]);
        processFile(newFile);
      }
    });
  };

  const processFile = async (file: UploadedFile) => {
    // Simulate file upload
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUploadedFiles(prev => 
      prev.map(f => f.id === file.id ? { ...f, status: 'processing' } : f)
    );

    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock extracted data
    const mockData = {
      amount: Math.floor(Math.random() * 100) + 10,
      merchant: ['Supermarket', 'Restaurant', 'Gas Station', 'Coffee Shop'][Math.floor(Math.random() * 4)],
      category: categories[Math.floor(Math.random() * categories.length)].name,
      date: new Date().toISOString().split('T')[0],
      items: [
        { name: 'Item 1', price: 15.99 },
        { name: 'Item 2', price: 8.50 },
        { name: 'Item 3', price: 12.75 },
      ],
    };

    setUploadedFiles(prev => 
      prev.map(f => f.id === file.id ? { 
        ...f, 
        status: 'completed', 
        extractedData: mockData 
      } : f)
    );

    // Add expense to budget
    addExpense({
      amount: mockData.amount,
      category: mockData.category,
      description: `${mockData.merchant} - Receipt`,
      date: mockData.date,
      receiptUrl: file.url,
    });

    // Add success notification
    addNotification({
      type: 'success',
      title: 'Receipt Processed',
      message: `Successfully extracted $${mockData.amount} expense from ${mockData.merchant}`,
    });
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-8"
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('uploadReceipts')}</h1>
        <p className="text-gray-600 mb-8">Upload your receipts and let AI extract the expense data automatically</p>

        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            dragActive
              ? 'border-emerald-500 bg-emerald-50/50'
              : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/30'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <motion.div
            animate={{ scale: dragActive ? 1.05 : 1 }}
            transition={{ type: "spring", bounce: 0.3 }}
          >
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('dragDrop')}
            </h3>
            <p className="text-gray-600 mb-4">
              Supports JPG, PNG, PDF files up to 10MB
            </p>
            <motion.button
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Select Files
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {uploadedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Uploaded Files</h2>
            <div className="space-y-4">
              {uploadedFiles.map((file) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {file.type.startsWith('image/') ? (
                        <Image className="w-8 h-8 text-blue-500" />
                      ) : (
                        <FileText className="w-8 h-8 text-red-500" />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{file.name}</p>
                        <p className="text-sm text-gray-600">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {file.status === 'uploading' && (
                        <div className="flex items-center space-x-2 text-blue-600">
                          <Loader className="w-4 h-4 animate-spin" />
                          <span className="text-sm">Uploading...</span>
                        </div>
                      )}
                      {file.status === 'processing' && (
                        <div className="flex items-center space-x-2 text-orange-600">
                          <Loader className="w-4 h-4 animate-spin" />
                          <span className="text-sm">{t('processingReceipt')}</span>
                        </div>
                      )}
                      {file.status === 'completed' && (
                        <div className="flex items-center space-x-2 text-emerald-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">{t('receiptProcessed')}</span>
                        </div>
                      )}
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-1 hover:bg-red-100 rounded-lg transition-colors duration-200"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                  
                  {file.extractedData && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-white/40"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Amount</p>
                          <p className="text-lg font-bold text-gray-900">
                            ${file.extractedData.amount}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Merchant</p>
                          <p className="text-sm text-gray-900">{file.extractedData.merchant}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Category</p>
                          <p className="text-sm text-gray-900">{file.extractedData.category}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Date</p>
                          <p className="text-sm text-gray-900">{file.extractedData.date}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
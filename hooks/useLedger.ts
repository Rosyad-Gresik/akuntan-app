'use client';

import { useState, useMemo, useEffect } from 'react';

export interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export interface Invoice {
  id: number;
  clientName: string;
  description: string;
  price: number;
  qty: number;
  taxRate: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
  date: string;
  status: 'paid' | 'pending';
}

export interface Settings {
  companyName: string;
  email: string;
  globalTaxRate: number;
  currency: 'IDR' | 'USD';
}

const initialTransactions: Transaction[] = [
  { id: 1, text: "Gaji Bulanan", amount: 25000000, type: 'income', category: "Salary", date: "2024-05-01" },
  { id: 2, text: "Sewa Kantor", amount: 5000000, type: 'expense', category: "Rent", date: "2024-05-02" },
  { id: 3, text: "Pembayaran Klien A", amount: 15000000, type: 'income', category: "Invoicing", date: "2024-05-05" },
  { id: 4, text: "Langganan AWS", amount: 1200000, type: 'expense', category: "SaaS", date: "2024-05-07" },
  { id: 5, text: "Makan Siang Tim", amount: 450000, type: 'expense', category: "Food", date: "2024-05-10" },
];

const defaultSettings: Settings = {
  companyName: 'Akuntan Inc.',
  email: 'admin@akuntan.id',
  globalTaxRate: 11,
  currency: 'IDR',
};

export const formatCurrency = (amount: number, currency: 'IDR' | 'USD' = 'IDR') => {
  return new Intl.NumberFormat(currency === 'IDR' ? 'id-ID' : 'en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Deprecated: use formatCurrency
export const formatIDR = (amount: number) => formatCurrency(amount, 'IDR');

export function useLedger() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  // Load from localStorage
  useEffect(() => {
    const savedTransactions = localStorage.getItem('akuntan_transactions');
    const savedInvoices = localStorage.getItem('akuntan_invoices');
    const savedSettings = localStorage.getItem('akuntan_settings');
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
    if (savedInvoices) {
      setInvoices(JSON.parse(savedInvoices));
    }
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('akuntan_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('akuntan_invoices', JSON.stringify(invoices));
    }
  }, [invoices, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('akuntan_settings', JSON.stringify(settings));
    }
  }, [settings, isLoaded]);

  const metrics = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const netBalance = totalIncome - totalExpense;
    
    // Safety levels: Healthy if balance > 20% of income, Warning if < 20%, Critical if < 0
    const safetyLevel = (netBalance > (totalIncome * 0.2) 
      ? 'healthy' 
      : netBalance < 0 ? 'critical' : 'warning') as 'healthy' | 'warning' | 'critical';

    return {
      totalIncome,
      totalExpense,
      netBalance,
      safetyLevel,
      formattedIncome: formatCurrency(totalIncome, settings.currency),
      formattedExpense: formatCurrency(totalExpense, settings.currency),
      formattedBalance: formatCurrency(netBalance, settings.currency),
    };
  }, [transactions, settings.currency]);

  const addTransaction = (newTx: Transaction) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const addInvoice = (invoice: Invoice) => {
    setInvoices((prev) => [invoice, ...prev]);
    
    // Automatically add to master bookkeeping ledger as income
    const transactionEntry: Transaction = {
      id: Date.now() + 1, // Ensure unique ID if added in same ms
      text: `Invoice: ${invoice.clientName} - ${invoice.description}`,
      amount: invoice.grandTotal,
      type: 'income',
      category: 'Invoicing',
      date: invoice.date
    };
    addTransaction(transactionEntry);
  };

  const updateSettings = (newSettings: Settings) => {
    setSettings(newSettings);
  };

  const resetLedger = () => {
    setTransactions([]);
    setInvoices([]);
    localStorage.removeItem('akuntan_transactions');
    localStorage.removeItem('akuntan_invoices');
  };

  const importTransactions = (newTxs: Transaction[]) => {
    setTransactions((prev) => [...newTxs, ...prev]);
  };

  return {
    transactions,
    invoices,
    metrics,
    settings,
    isLoaded,
    addTransaction,
    addInvoice,
    updateSettings,
    resetLedger,
    importTransactions,
  };
}

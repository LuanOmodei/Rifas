'use client';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import MyTicketsForm from '../components/MyTicketsForm';
import PurchaseHistoryCard from '../components/PurchaseHistoryCard';
import { motion } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface PurchaseHistory {
  id: string;
  date: string;
  quantity: number;
  amount: number;
  numbers: number[];
}

interface HistoryResponse {
  name: string;
  purchases: PurchaseHistory[];
}

export default function MeusBilhetesPage() {
  const [history, setHistory] = useState<HistoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      const lastPurchaseRaw = localStorage.getItem('lastPurchase');
      if (lastPurchaseRaw) {
        const lastPurchase = JSON.parse(lastPurchaseRaw);
        setSuccessMessage(`Pagamento confirmado! Seus ${lastPurchase.numbers.length} números da sorte estão listados abaixo.`);
        localStorage.removeItem('lastPurchase');
      }
    }
  }, [searchParams]);

  const fetchHistory = async (cpf: string, phoneNumber: string) => {
    setIsLoading(true);
    setError('');
    setSuccessMessage('');
    setHistory(null);
    try {
      const response = await axios.post(`${API_URL}/users/history`, { cpf, phoneNumber });
      setHistory(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao buscar histórico. Verifique os dados.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <h1 className="text-4xl font-bold text-center mb-8 text-dark-text">Meus Bilhetes</h1>
      
      {successMessage && (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-green-100 border-l-4 border-secondary text-green-800 p-4 mb-8 rounded-r-lg" role="alert"
        >
          <p className="font-bold">Sucesso!</p>
          <p>{successMessage}</p>
        </motion.div>
      )}

      <div className="bg-white p-8 rounded-xl shadow-lg">
        <MyTicketsForm onSearch={fetchHistory} isLoading={isLoading} />
      </div>

      {isLoading && <div className="text-center mt-8 text-primary animate-pulse">Buscando seu histórico...</div>}
      {error && <div className="text-center mt-8 text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
      
      {history && (
        <div className="mt-10">
          <h2 className="text-3xl font-semibold mb-6 text-dark-text">Olá, {history.name}!</h2>
          {history.purchases.length > 0 ? (
            <div className="space-y-6">
              {history.purchases.map((purchase, index) => (
                <motion.div
                  key={purchase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <PurchaseHistoryCard purchase={purchase} />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-light-text mt-8">Nenhuma compra confirmada encontrada para este usuário.</p>
          )}
        </div>
      )}
    </motion.div>
  );
}

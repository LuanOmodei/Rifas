'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { io } from 'socket.io-client';
import { motion } from 'framer-motion';

import PrizeInfo from './components/PrizeInfo';
import ProgressBar from './components/ProgressBar';
import PurchaseForm from './components/PurchaseForm';
import QRCodeModal from './components/QRCodeModal';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface ProgressData {
  totalRaised: number;
  goal: number;
  percentage: number;
}

interface PurchaseResponse {
  purchaseId: string;
  qrCode: string;
  pixCopyPaste: string;
}

export default function Home() {
  const [progress, setProgress] = useState<ProgressData>({
    totalRaised: 0,
    goal: 1000000,
    percentage: 0,
  });
  const [purchaseData, setPurchaseData] = useState<PurchaseResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchInitialProgress = async () => {
      try {
        const response = await axios.get(`${API_URL}/progress`);
        setProgress(response.data);
      } catch (err) {
        console.error('Falha ao buscar progresso inicial:', err);
        setError('Não foi possível carregar os dados da campanha.');
      }
    };
    fetchInitialProgress();

    const socketUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3001';
    const socket = io(socketUrl);
    
    socket.on('progress_update', (data: ProgressData) => {
      setProgress(data);
    });

    if (purchaseData) {
      socket.emit('join_purchase_room', purchaseData.purchaseId);
      socket.on('purchase_confirmed', (data: { purchaseId: string, numbers: number[] }) => {
        if (data.purchaseId === purchaseData.purchaseId) {
          localStorage.setItem('lastPurchase', JSON.stringify(data));
          router.push('/meus-bilhetes?success=true');
        }
      });
    }

    return () => {
      socket.disconnect();
    };
  }, [purchaseData, router]);

  return (
    <div className="w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center space-y-10"
      >
        <PrizeInfo />
        <div className="w-full max-w-4xl">
          <ProgressBar progressData={progress} />
        </div>
        <PurchaseForm 
          setIsLoading={setIsLoading} 
          setPurchaseData={setPurchaseData} 
          setError={setError}
        />
        {isLoading && <div className="text-xl font-semibold text-primary animate-pulse">Gerando seu PIX...</div>}
        {error && <div className="text-red-500 bg-red-100 p-3 rounded-lg w-full max-w-lg text-center">{error}</div>}
      </motion.div>
      {purchaseData && (
        <QRCodeModal
          purchaseData={purchaseData}
          onClose={() => setPurchaseData(null)}
        />
      )}
    </div>
  );
}

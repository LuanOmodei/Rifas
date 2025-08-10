import { motion } from 'framer-motion';

interface ProgressData {
  totalRaised: number;
  goal: number;
  percentage: number;
}

export default function ProgressBar({ progressData }: { progressData: ProgressData }) {
  const percentage = Math.min(progressData.percentage, 100);
  
  return (
    <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <div className="flex justify-between items-center mb-2 text-dark-text">
        <span className="font-semibold text-lg">
          Arrecadado: <span className="text-secondary">R$ {progressData.totalRaised.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </span>
        <span className="font-medium text-light-text">
          Meta: R$ {progressData.goal.toLocaleString('pt-BR')}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <motion.div
          className="bg-gradient-to-r from-secondary to-green-400 h-4 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

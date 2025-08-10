import { PurchaseHistory } from '../meus-bilhetes/page';
import { FiCalendar, FiHash } from 'react-icons/fi';

export default function PurchaseHistoryCard({ purchase }: { purchase: PurchaseHistory }) {
  const formattedDate = new Date(purchase.date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-4 pb-4 border-b">
        <div className="flex items-center space-x-2 text-sm text-light-text">
          <FiCalendar />
          <span>{formattedDate}</span>
        </div>
        <span className="text-sm font-semibold text-dark-text">
          {purchase.quantity} bilhetes - R$ {Number(purchase.amount).toFixed(2)}
        </span>
      </div>
      <div className="bg-light-bg p-4 rounded-lg">
        <h4 className="font-semibold mb-3 text-dark-text flex items-center space-x-2"><FiHash /> <span>Seus números da sorte:</span></h4>
        <div className="flex flex-wrap gap-2">
          {purchase.numbers.map(num => (
            <span key={num} className="bg-indigo-100 text-primary text-xs font-bold px-3 py-1 rounded-full">
              {num.toString().padStart(7, '0')}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState, FormEvent } from 'react';
import { FiSearch } from 'react-icons/fi';

export default function MyTicketsForm({ onSearch, isLoading }: { onSearch: (cpf: string, phoneNumber: string) => void, isLoading: boolean }) {
  const [cpf, setCpf] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(cpf, phoneNumber);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-center text-light-text">Digite os mesmos dados usados na compra para ver seu histórico.</p>
      <div>
        <label htmlFor="cpf" className="block text-sm font-medium text-dark-text">CPF</label>
        <input id="cpf" value={cpf} onChange={(e) => setCpf(e.target.value)} maxLength={11} className="w-full p-3 border rounded-lg mt-1" required />
      </div>
      <div>
        <label htmlFor="phoneNumber" className="block text-sm font-medium text-dark-text">WhatsApp com DDD</label>
        <input id="phoneNumber" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full p-3 border rounded-lg mt-1" required />
      </div>
      <button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 disabled:bg-gray-400">
        <FiSearch />
        <span>{isLoading ? 'Buscando...' : 'Buscar Meus Bilhetes'}</span>
      </button>
    </form>
  );
}

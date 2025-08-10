import React, { useState, FormEvent } from 'react';
import axios from 'axios';
import { FiUsers, FiMail, FiCreditCard, FiPhone, FiPlusCircle, FiMinusCircle } from 'react-icons/fi';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function PurchaseForm({ setIsLoading, setPurchaseData, setError }: any) {
  const [quantity, setQuantity] = useState(20);
  const [formData, setFormData] = useState({ name: '', email: '', cpf: '', phoneNumber: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_URL}/purchases`, {
        ...formData,
        ticketQuantity: quantity,
      });
      setPurchaseData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message[0] || err.response?.data?.message || 'Falha ao gerar o PIX. Verifique seus dados.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleQuantity = (amount: number) => {
    setQuantity(prev => Math.max(20, prev + amount));
  }

  return (
    <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="text-3xl font-bold text-center text-dark-text mb-6">Participe Agora!</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <FiUsers className="absolute top-1/2 -translate-y-1/2 left-3 text-light-text" />
          <input name="name" placeholder="Nome Completo" onChange={handleInputChange} className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary" required />
        </div>
        <div className="relative">
          <FiMail className="absolute top-1/2 -translate-y-1/2 left-3 text-light-text" />
          <input name="email" type="email" placeholder="Seu melhor e-mail" onChange={handleInputChange} className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary" required />
        </div>
        <div className="relative">
          <FiCreditCard className="absolute top-1/2 -translate-y-1/2 left-3 text-light-text" />
          <input name="cpf" placeholder="CPF (apenas números)" maxLength={11} onChange={handleInputChange} className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary" required />
        </div>
        <div className="relative">
          <FiPhone className="absolute top-1/2 -translate-y-1/2 left-3 text-light-text" />
          <input name="phoneNumber" placeholder="WhatsApp com DDD" onChange={handleInputChange} className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-primary" required />
        </div>

        <div className="text-center border-t pt-6 space-y-4">
          <label className="font-semibold text-lg text-dark-text">Escolha a quantidade de números:</label>
          <div className="flex items-center justify-center space-x-4">
            <button type="button" onClick={() => handleQuantity(-10)} className="p-2 rounded-full bg-gray-200 text-dark-text hover:bg-gray-300"><FiMinusCircle /></button>
            <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(20, parseInt(e.target.value) || 20))} min="20" step="10" className="w-24 p-2 border rounded-lg text-center text-2xl font-bold"/>
            <button type="button" onClick={() => handleQuantity(10)} className="p-2 rounded-full bg-gray-200 text-dark-text hover:bg-gray-300"><FiPlusCircle /></button>
          </div>
          <p className="text-dark-text mt-2 text-xl">
            Valor a pagar: <span className="font-bold text-secondary">R$ {(quantity * 0.1).toFixed(2)}</span>
          </p>
        </div>

        <button type="submit" className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-4 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
          Gerar Pagamento PIX
        </button>
      </form>
    </div>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCopy } from 'react-icons/fi';

export default function QRCodeModal({ purchaseData, onClose }: any) {

  const copyToClipboard = () => {
    navigator.clipboard.writeText(purchaseData.pixCopyPaste);
    alert('Código PIX copiado!');
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-2xl font-bold text-light-text hover:text-dark-text">&times;</button>
          <h2 className="text-2xl font-bold mb-2 text-dark-text">Pague com PIX para confirmar</h2>
          <p className="text-light-text mb-4">Aguardando pagamento... A página será redirecionada automaticamente.</p>
          <div className="p-2 bg-white inline-block rounded-lg border">
            <img src={purchaseData.qrCode} alt="PIX QR Code" className="mx-auto" />
          </div>
          <button onClick={copyToClipboard} className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-dark-text font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2">
            <FiCopy />
            <span>Copiar Código PIX</span>
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

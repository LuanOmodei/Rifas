import { FiGift } from 'react-icons/fi';

export default function PrizeInfo() {
  return (
    <div className="text-center p-8 bg-white rounded-2xl shadow-xl w-full max-w-4xl border border-gray-100">
      <h1 className="text-4xl md:text-5xl font-bold text-dark-text">
        Concorra a um Prêmio Incrível!
      </h1>
      <p className="text-light-text mt-3 text-lg">
        Ao participar, você apoia [descrever a causa beneficente aqui].
      </p>
      <div className="mt-8 bg-indigo-50 p-6 rounded-xl border-2 border-dashed border-primary">
        <FiGift className="mx-auto text-5xl text-primary mb-4" />
        <h2 className="text-3xl font-semibold text-primary">
          Prêmio: [Descrever o Bem ou Serviço no Valor de R$ 20.000]
        </h2>
        <p className="text-indigo-400 mt-2">
          Ex: Um Carro 0km, Uma Viagem Internacional, etc.
        </p>
      </div>
    </div>
  );
}

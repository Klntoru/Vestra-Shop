
import React, { useState } from 'react';
import { CartItem, Order } from '../types';

interface PaymentProps {
  items: CartItem[];
  tableNumber: string | null;
  vespayBalance: number;
  onSuccess: (order: Order) => void;
  onCancel: () => void;
}

const Payment: React.FC<PaymentProps> = ({ items, tableNumber, vespayBalance, onSuccess, onCancel }) => {
  const [method, setMethod] = useState<'GOPAY' | 'OVO' | 'QRIS' | 'CARD' | 'VESPAY'>('VESPAY');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const isBalanceInsufficient = method === 'VESPAY' && vespayBalance < total;

  const handlePay = () => {
    if (isBalanceInsufficient) return;

    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      const order: Order = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        items,
        total,
        tableNumber,
        status: 'paid',
        timestamp: new Date()
      };
      
      // Notify parent about success, balance deduction is handled in handlePaymentSuccess in App.tsx
      onSuccess(order);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <button onClick={onCancel} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
          <i className="fa-solid fa-chevron-left text-slate-600"></i>
        </button>
        <h2 className="text-2xl font-bold">Pembayaran</h2>
      </div>

      <div className="bg-slate-900 rounded-[2rem] p-8 text-white mb-10 shadow-xl shadow-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <i className="fa-solid fa-receipt text-8xl"></i>
        </div>
        <p className="text-slate-400 text-sm mb-2 uppercase tracking-widest font-bold">Total Pembayaran</p>
        <h3 className="text-4xl font-bold mb-8 relative z-10">Rp {total.toLocaleString('id-ID')}</h3>
        <div className="flex items-center gap-3 text-xs text-slate-400 bg-white/5 p-3 rounded-xl w-fit">
          <i className="fa-solid fa-lock text-emerald-400"></i>
          <span className="font-medium tracking-wide">SECURE ENCRYPTED PAYMENT</span>
        </div>
      </div>

      <h4 className="text-xs font-bold text-slate-400 uppercase mb-5 px-1 tracking-widest">Pilih Metode Cashless</h4>
      <div className="space-y-3 mb-12">
        {[
          { 
            id: 'VESPAY', 
            label: 'Vespay (Saldo Digital)', 
            icon: 'fa-bolt-lightning', 
            color: 'bg-indigo-600',
            subtitle: `Sisa Saldo: Rp ${vespayBalance.toLocaleString('id-ID')}`,
            error: isBalanceInsufficient ? 'Saldo tidak mencukupi' : null
          },
          { id: 'QRIS', label: 'QRIS (Semua E-Wallet)', icon: 'fa-qrcode', color: 'bg-slate-800', subtitle: 'Scan langsung dari layar' },
          { id: 'GOPAY', label: 'GoPay', icon: 'fa-wallet', color: 'bg-blue-500', subtitle: 'Metode instan Gojek' },
          { id: 'CARD', label: 'Kartu Kredit/Debit', icon: 'fa-credit-card', color: 'bg-orange-500', subtitle: 'Visa, Mastercard' }
        ].map(pm => (
          <button
            key={pm.id}
            onClick={() => setMethod(pm.id as any)}
            className={`w-full p-5 rounded-2xl border-2 flex items-center gap-5 transition-all duration-200 ${
              method === pm.id 
              ? (pm.id === 'VESPAY' && isBalanceInsufficient ? 'border-red-200 bg-red-50' : 'border-indigo-600 bg-indigo-50/30 shadow-sm')
              : 'border-slate-100 bg-white hover:border-slate-200'
            }`}
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${pm.color} shrink-0 shadow-sm`}>
              <i className={`fa-solid ${pm.icon} text-xl`}></i>
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-slate-900 text-lg mb-0.5">{pm.label}</p>
              <p className={`text-sm ${pm.id === 'VESPAY' && isBalanceInsufficient ? 'text-red-500 font-bold' : 'text-slate-400'}`}>
                {pm.subtitle}
              </p>
            </div>
            {method === pm.id && (
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs ${pm.id === 'VESPAY' && isBalanceInsufficient ? 'bg-red-500' : 'bg-indigo-600'}`}>
                <i className={`fa-solid ${pm.id === 'VESPAY' && isBalanceInsufficient ? 'fa-xmark' : 'fa-check'}`}></i>
              </div>
            )}
          </button>
        ))}
      </div>

      <button
        disabled={isProcessing || isBalanceInsufficient}
        onClick={handlePay}
        className={`w-full py-6 rounded-[2rem] font-bold text-xl shadow-2xl transition-all flex items-center justify-center gap-4 ${
          isProcessing || isBalanceInsufficient
          ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100 active:scale-[0.98]'
        }`}
      >
        {isProcessing ? (
          <>
            <i className="fa-solid fa-circle-notch fa-spin"></i>
            Memproses Pembayaran...
          </>
        ) : isBalanceInsufficient ? (
          <>
            <i className="fa-solid fa-triangle-exclamation"></i>
            Saldo Tidak Mencukupi
          </>
        ) : (
          <>
            Bayar Rp {total.toLocaleString('id-ID')}
            <i className="fa-solid fa-circle-check"></i>
          </>
        )}
      </button>

      {isBalanceInsufficient && (
        <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
          <i className="fa-solid fa-info-circle text-lg"></i>
          <p className="text-sm font-medium">Saldo Vespay Anda kurang. Silakan Top Up di menu Profil atau gunakan metode lain.</p>
        </div>
      )}
    </div>
  );
};

export default Payment;

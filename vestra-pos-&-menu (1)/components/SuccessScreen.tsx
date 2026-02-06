
import React from 'react';
import { Order } from '../types';

interface SuccessScreenProps {
  order: Order;
  onReturn: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ order, onReturn }) => {
  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center animate-in fade-in zoom-in duration-500">
      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-8 relative">
        <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-20"></div>
        <i className="fa-solid fa-check text-4xl text-emerald-600 relative z-10"></i>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 mb-2">Terima Kasih!</h2>
      <p className="text-slate-500 mb-8 px-4">Pembayaran Anda telah diterima. Pesanan Anda sedang dipersiapkan oleh tim dapur kami.</p>

      <div className="w-full max-w-md bg-white border border-dashed border-slate-200 rounded-3xl p-8 mb-10 text-left shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b border-slate-50 pb-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID</span>
          <span className="font-mono text-sm font-bold text-indigo-600">#{order.id}</span>
        </div>
        
        <div className="space-y-4 mb-8">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span className="text-slate-600"><span className="font-bold text-slate-900">{item.quantity}x</span> {item.name}</span>
              <span className="font-bold text-slate-900">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          <span className="font-bold text-slate-900">Total Dibayar</span>
          <span className="text-2xl font-bold text-indigo-600">Rp {order.total.toLocaleString('id-ID')}</span>
        </div>
        
        {order.tableNumber && (
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2 text-indigo-600">
            <i className="fa-solid fa-table text-xs"></i>
            <span className="text-xs font-bold uppercase tracking-wide">Meja #{order.tableNumber}</span>
          </div>
        )}
      </div>

      <button
        onClick={onReturn}
        className="w-full max-w-md py-5 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3"
      >
        <i className="fa-solid fa-house-chimney text-sm"></i>
        Kembali ke Beranda
      </button>
      
      <p className="mt-6 text-xs text-slate-400">
        Resi telah dikirimkan ke email terdaftar Anda.
      </p>
    </div>
  );
};

export default SuccessScreen;

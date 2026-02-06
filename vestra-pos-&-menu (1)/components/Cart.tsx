
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
  tableNumber: string | null;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onCheckout, tableNumber }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
        <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mb-8">
          <i className="fa-solid fa-cart-shopping text-5xl text-slate-300"></i>
        </div>
        <h2 className="text-2xl font-bold mb-3 text-slate-900">Keranjang Kosong</h2>
        <p className="text-slate-500 mb-8 max-w-sm">Anda belum menambahkan menu apapun ke dalam daftar pesanan.</p>
        <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100">Cari Menu</button>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-slate-900">Pesanan Anda</h2>
      
      {tableNumber && (
        <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl mb-8 flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <i className="fa-solid fa-table"></i>
          </div>
          <div>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Informasi Lokasi</span>
            <p className="text-lg font-bold text-indigo-700 leading-none">Duduk di Meja #{tableNumber}</p>
          </div>
        </div>
      )}

      <div className="space-y-4 mb-12">
        {items.map(item => (
          <div key={item.id} className="flex gap-6 items-center p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-xl text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-400">{item.category}</p>
                </div>
                <p className="text-lg font-bold text-slate-900">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-xl">
                  <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-slate-500 hover:text-slate-900 transition-colors"><i className="fa-solid fa-minus text-xs"></i></button>
                  <span className="text-base font-bold w-6 text-center">{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-slate-500 hover:text-slate-900 transition-colors"><i className="fa-solid fa-plus text-xs"></i></button>
                </div>
                <button onClick={() => onUpdateQuantity(item.id, -item.quantity)} className="text-red-400 hover:text-red-600 text-sm font-bold flex items-center gap-2">
                  <i className="fa-solid fa-trash-can"></i>
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-4 mb-10 shadow-sm">
        <div className="flex justify-between text-slate-500 text-lg">
          <span>Subtotal</span>
          <span>Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-slate-500 text-lg">
          <span>Pajak Restoran (10%)</span>
          <span>Rp {tax.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-2xl font-bold text-slate-900 pt-4 border-t border-slate-50">
          <span>Total Pembayaran</span>
          <span className="text-indigo-600">Rp {total.toLocaleString('id-ID')}</span>
        </div>
      </div>

      <button 
        onClick={onCheckout}
        className="w-full py-6 bg-slate-900 hover:bg-black text-white rounded-[2rem] font-bold text-xl transition-all transform active:scale-[0.98] shadow-2xl shadow-slate-200 flex items-center justify-center gap-4"
      >
        Konfirmasi & Bayar
        <i className="fa-solid fa-arrow-right text-lg"></i>
      </button>
    </div>
  );
};

export default Cart;

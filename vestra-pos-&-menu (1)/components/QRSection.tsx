
import React, { useState } from 'react';

interface QRSectionProps {
  onScan: (table: string) => void;
}

const QRSection: React.FC<QRSectionProps> = ({ onScan }) => {
  const [selectedTable, setSelectedTable] = useState<string>('01');

  return (
    <div className="p-6 text-center">
      <div className="mb-10 pt-8">
        <h2 className="text-2xl font-bold mb-3">Order via QR</h2>
        <p className="text-slate-500">Scan QR di meja Anda untuk memulai pesanan yang langsung terhubung ke sistem dapur.</p>
      </div>

      <div className="relative inline-block p-8 bg-white rounded-3xl shadow-xl border border-slate-100 mb-10">
        <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-3xl m-2 pointer-events-none"></div>
        {/* Simulated QR Code */}
        <div className="w-48 h-48 bg-slate-900 rounded-lg flex items-center justify-center overflow-hidden">
          <div className="grid grid-cols-4 grid-rows-4 gap-1 p-2 w-full h-full opacity-90">
            {[...Array(16)].map((_, i) => (
              <div key={i} className={`rounded-sm ${Math.random() > 0.4 ? 'bg-white' : 'bg-transparent'}`}></div>
            ))}
          </div>
        </div>
        <div className="mt-4 font-mono text-xs text-slate-400">TABLE_VSTR_{selectedTable}</div>
      </div>

      <div className="max-w-xs mx-auto space-y-4">
        <div className="flex flex-col gap-2 text-left">
          <label className="text-xs font-bold text-slate-500 uppercase px-1">Simulasi Pilih Meja</label>
          <select 
            value={selectedTable}
            onChange={(e) => setSelectedTable(e.target.value)}
            className="w-full p-4 bg-white border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="01">Meja 01 - Jendela Utama</option>
            <option value="02">Meja 02 - Sudut Dalam</option>
            <option value="03">Meja 03 - Bar Lounge</option>
            <option value="04">Meja 04 - VIP Room</option>
          </select>
        </div>
        
        <button 
          onClick={() => onScan(selectedTable)}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-3"
        >
          <i className="fa-solid fa-camera"></i>
          Konfirmasi Scan Meja
        </button>
      </div>

      <div className="mt-12 p-4 bg-slate-100 rounded-2xl flex items-start gap-4 text-left">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
          <i className="fa-solid fa-shield-halved text-emerald-500"></i>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-1">Keamanan Transaksi</h4>
          <p className="text-xs text-slate-500 leading-relaxed">Sistem QR terenkripsi memastikan pesanan Anda tidak dapat dimanipulasi oleh pihak lain.</p>
        </div>
      </div>
    </div>
  );
};

export default QRSection;

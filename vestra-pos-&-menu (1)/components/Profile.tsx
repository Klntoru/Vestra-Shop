
import React, { useState } from 'react';
import { Order, UserProfile } from '../types';

interface ProfileProps {
  user: UserProfile;
  history: Order[];
  onTopUp: (amount: number) => void;
  onLogout: () => void;
}

type SubScreen = 'MAIN' | 'HISTORY' | 'TOPUP' | 'METHODS' | 'SECURITY' | 'SETTINGS';

const Profile: React.FC<ProfileProps> = ({ user, history, onTopUp, onLogout }) => {
  const [activeScreen, setActiveScreen] = useState<SubScreen>('MAIN');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'HISTORY':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveScreen('MAIN')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h2 className="text-2xl font-bold text-slate-900">Riwayat Transaksi</h2>
            </div>
            {history.length === 0 ? (
              <div className="text-center py-20 text-slate-400">
                <i className="fa-solid fa-receipt text-5xl mb-4 opacity-20"></i>
                <p>Belum ada transaksi.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((order) => (
                  <div key={order.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-slate-900 text-lg">Pesanan #{order.id}</p>
                        <p className="text-xs text-slate-500">{new Date(order.timestamp).toLocaleString()}</p>
                      </div>
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-lg uppercase">BERHASIL</span>
                    </div>
                    <div className="text-sm text-slate-500 mb-4 bg-slate-50 p-3 rounded-xl">
                      {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                      <span className="text-lg font-bold text-slate-900">Rp {order.total.toLocaleString('id-ID')}</span>
                      <button className="text-indigo-600 text-sm font-bold hover:underline">Lihat Detail</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'TOPUP':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveScreen('MAIN')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h2 className="text-2xl font-bold text-slate-900">Top Up Vespay</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[50000, 100000, 200000, 500000].map(amount => (
                <button 
                  key={amount}
                  onClick={() => {
                    onTopUp(amount);
                    alert(`Top up Rp ${amount.toLocaleString('id-ID')} berhasil!`);
                    setActiveScreen('MAIN');
                  }}
                  className="p-8 bg-white border border-slate-200 rounded-3xl font-bold text-slate-900 hover:border-indigo-600 hover:bg-indigo-50 transition-all text-center text-lg"
                >
                  Rp {amount.toLocaleString('id-ID')}
                </button>
              ))}
            </div>
            <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
              <div className="flex gap-4 items-start">
                <i className="fa-solid fa-circle-info text-indigo-500 mt-1"></i>
                <p className="text-sm text-indigo-700 leading-relaxed">
                  Dana yang Anda masukkan akan langsung tersedia di saldo Vespay Anda dan dapat digunakan untuk memesan menu di seluruh jaringan Vestra.
                </p>
              </div>
            </div>
          </div>
        );

      case 'METHODS':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveScreen('MAIN')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h2 className="text-2xl font-bold text-slate-900">Metode Pembayaran</h2>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-white border border-slate-200 rounded-3xl flex items-center gap-4 shadow-sm">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl">
                  <i className="fa-solid fa-bolt-lightning"></i>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg text-slate-900">Vespay</p>
                  <p className="text-sm text-slate-500">Saldo: Rp {user.balance.toLocaleString('id-ID')}</p>
                </div>
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full uppercase tracking-wider">UTAMA</span>
              </div>
              <div className="p-6 bg-white border border-slate-200 rounded-3xl flex items-center gap-4 opacity-50 shadow-sm">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white text-xl">
                  <i className="fa-brands fa-cc-visa"></i>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg text-slate-900">Visa •••• 4242</p>
                  <p className="text-sm text-slate-500">Expired 12/26</p>
                </div>
              </div>
              <button className="w-full py-6 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-bold text-sm hover:border-indigo-300 hover:text-indigo-400 transition-all">
                + Tambah Kartu Baru
              </button>
            </div>
          </div>
        );

      case 'SECURITY':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveScreen('MAIN')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h2 className="text-2xl font-bold text-slate-900">Keamanan</h2>
            </div>
            <div className="space-y-4">
              <SecurityToggle label="Biometrik / Face ID" initial={true} />
              <SecurityToggle label="Otentikasi Dua Faktor" initial={false} />
              <SecurityToggle label="Notifikasi Login Baru" initial={true} />
              <button className="w-full p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center text-slate-700 font-bold shadow-sm hover:bg-slate-50 transition-colors">
                <span>Ubah PIN Vespay</span>
                <i className="fa-solid fa-chevron-right text-xs text-slate-300"></i>
              </button>
            </div>
          </div>
        );

      case 'SETTINGS':
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveScreen('MAIN')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <h2 className="text-2xl font-bold text-slate-900">Pengaturan</h2>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center shadow-sm">
                <span className="font-bold text-slate-900">Bahasa</span>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-50 px-4 py-2 rounded-xl">Indonesia</span>
              </div>
              <div className="p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center shadow-sm">
                <span className="font-bold text-slate-900">Tema Aplikasi</span>
                <span className="text-sm text-slate-500 font-medium">Light Mode (Default)</span>
              </div>
              <div className="p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center shadow-sm">
                <span className="font-bold text-slate-900">Versi Aplikasi</span>
                <span className="text-sm text-slate-400">v2.4.0-stable</span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto md:py-8">
            <h2 className="text-3xl font-bold mb-10 text-slate-900 px-2">Profil Saya</h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Profile Info & Card */}
              <div className="lg:col-span-5 space-y-6">
                {/* User Info Card */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center gap-6">
                  <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 relative shrink-0">
                    <i className="fa-solid fa-user text-4xl"></i>
                    <div className={`absolute -bottom-1 -right-1 w-8 h-8 border-4 border-white rounded-full ${user.isGuest ? 'bg-slate-400' : 'bg-emerald-500'}`}></div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{user.name}</h3>
                    <p className="text-sm text-slate-500 mb-3">{user.email}</p>
                    <div className="flex items-center gap-1">
                      <span className={`px-4 py-1.5 ${user.isGuest ? 'bg-slate-100 text-slate-600' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'} text-[10px] font-bold rounded-full uppercase tracking-widest`}>
                        {user.tier}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vespay Card */}
                <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-2xl shadow-indigo-100 relative overflow-hidden group">
                  <div className="absolute -right-6 -bottom-6 opacity-10 rotate-12 group-hover:scale-110 transition-transform duration-500">
                    <i className="fa-solid fa-bolt-lightning text-[12rem]"></i>
                  </div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-center mb-10">
                      <div className="flex items-center gap-2">
                        <i className="fa-solid fa-bolt-lightning text-yellow-300"></i>
                        <span className="text-sm font-bold tracking-widest uppercase">VESPAY BALANCE</span>
                      </div>
                      <i className="fa-solid fa-circle-info text-indigo-300 text-lg"></i>
                    </div>
                    <h4 className="text-4xl font-bold mb-3">Rp {user.balance.toLocaleString('id-ID')}</h4>
                    <p className="text-sm text-indigo-200 mb-8 max-w-[200px] leading-relaxed">Nikmati pembayaran instan dan eksklusif di Vestra.</p>
                    
                    <button 
                      onClick={() => setActiveScreen('TOPUP')}
                      className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-bold text-base shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <i className="fa-solid fa-plus-circle"></i>
                      Top Up Saldo
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Menu Options */}
              <div className="lg:col-span-7">
                <div className="space-y-4">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Akun & Keamanan</h5>
                  <ProfileOption 
                    icon="fa-clock-rotate-left" 
                    label="Riwayat Transaksi" 
                    color="text-indigo-600" 
                    bg="bg-indigo-50"
                    onClick={() => setActiveScreen('HISTORY')} 
                  />
                  <ProfileOption 
                    icon="fa-credit-card" 
                    label="Metode Pembayaran" 
                    color="text-emerald-600" 
                    bg="bg-emerald-50"
                    onClick={() => setActiveScreen('METHODS')} 
                  />
                  <ProfileOption 
                    icon="fa-shield-halved" 
                    label="Keamanan Akun" 
                    color="text-orange-600" 
                    bg="bg-orange-50"
                    onClick={() => setActiveScreen('SECURITY')} 
                  />
                  <ProfileOption 
                    icon="fa-gear" 
                    label="Pengaturan" 
                    color="text-slate-600" 
                    bg="bg-slate-50"
                    onClick={() => setActiveScreen('SETTINGS')} 
                  />

                  <div className="pt-8">
                    <button 
                      onClick={() => {
                        if (window.confirm('Yakin ingin keluar?')) {
                          onLogout();
                          setActiveScreen('MAIN');
                        }
                      }}
                      className="w-full py-5 border-2 border-slate-100 text-red-500 font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-red-50 hover:border-red-100 transition-all active:scale-95"
                    >
                      <i className="fa-solid fa-right-from-bracket"></i>
                      Keluar dari Akun
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return <div className="p-6 md:p-8">{renderScreen()}</div>;
};

const SecurityToggle: React.FC<{ label: string; initial: boolean }> = ({ label, initial }) => {
  const [enabled, setEnabled] = useState(initial);
  return (
    <div className="p-6 bg-white border border-slate-100 rounded-3xl flex justify-between items-center shadow-sm">
      <span className="font-bold text-slate-700">{label}</span>
      <button 
        onClick={() => setEnabled(!enabled)}
        className={`w-14 h-7 rounded-full transition-all relative ${enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
      >
        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${enabled ? 'left-8' : 'left-1'}`}></div>
      </button>
    </div>
  );
};

interface ProfileOptionProps {
  icon: string;
  label: string;
  color: string;
  bg: string;
  onClick: () => void;
}

const ProfileOption: React.FC<ProfileOptionProps> = ({ icon, label, color, bg, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full p-5 bg-white border border-slate-100 rounded-[1.5rem] flex items-center justify-between hover:border-indigo-100 transition-all shadow-sm group active:scale-[0.99] hover:shadow-md"
  >
    <div className="flex items-center gap-5">
      <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
        <i className={`fa-solid ${icon} text-xl`}></i>
      </div>
      <span className="font-bold text-slate-800 text-lg">{label}</span>
    </div>
    <i className="fa-solid fa-chevron-right text-slate-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all"></i>
  </button>
);

export default Profile;

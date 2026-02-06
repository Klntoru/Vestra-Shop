
import React, { useState, useMemo } from 'react';
import { AppView, MenuItem, CartItem, Order, UserProfile } from './types';
import { MENU_ITEMS } from './constants';
import MenuList from './components/MenuList';
import Cart from './components/Cart';
import AdminDashboard from './components/AdminDashboard';
import Payment from './components/Payment';
import SuccessScreen from './components/SuccessScreen';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.MENU);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);

  const [user, setUser] = useState<UserProfile>({
    name: "Adit Mch",
    email: "m.adityaanoer@gmail.com",
    balance: 300000,
    tier: "Developer Tier",
    isGuest: false
  });

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const totalItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const handleCheckout = () => {
    setCurrentView(AppView.PAYMENT);
  };

  const handlePaymentSuccess = (order: Order) => {
    setLastOrder(order);
    setOrderHistory(prev => [order, ...prev]);
    // Fix: Only update balance once here
    setUser(prev => ({ ...prev, balance: prev.balance - order.total }));
    setCart([]);
    setCurrentView(AppView.SUCCESS);
  };

  const handleTopUp = (amount: number) => {
    setUser(prev => ({ ...prev, balance: prev.balance + amount }));
  };

  const handleLogout = () => {
    setUser({
      name: "Guest",
      email: "guest@vestra.io",
      balance: 0,
      tier: "Guest Account",
      isGuest: true
    });
    alert("Berhasil keluar. Sekarang Anda masuk sebagai Guest.");
    setCurrentView(AppView.MENU);
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center w-full">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">VESTRA</h1>
          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest hidden sm:block">
            {tableNumber ? `Table ${tableNumber}` : 'Online Ordering'}
          </p>
        </div>
        <button 
          onClick={() => setCurrentView(AppView.ADMIN)}
          className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
        >
          <i className="fa-solid fa-chart-line"></i>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 overflow-y-auto w-full">
        <div className="max-w-7xl mx-auto">
          {currentView === AppView.MENU && (
            <MenuList onAddToCart={addToCart} />
          )}
          {currentView === AppView.CART && (
            <Cart 
              items={cart} 
              onUpdateQuantity={updateQuantity} 
              onCheckout={handleCheckout}
              tableNumber={tableNumber}
            />
          )}
          {currentView === AppView.PAYMENT && (
            <Payment 
              items={cart} 
              tableNumber={tableNumber} 
              vespayBalance={user.balance}
              onSuccess={handlePaymentSuccess} 
              onCancel={() => setCurrentView(AppView.CART)} 
            />
          )}
          {currentView === AppView.ADMIN && (
            <AdminDashboard onClose={() => setCurrentView(AppView.MENU)} />
          )}
          {currentView === AppView.SUCCESS && lastOrder && (
            <SuccessScreen order={lastOrder} onReturn={() => setCurrentView(AppView.MENU)} />
          )}
          {currentView === AppView.PROFILE && (
            <Profile 
              user={user} 
              history={orderHistory} 
              onTopUp={handleTopUp}
              onLogout={handleLogout}
            />
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-4 flex justify-around items-center z-50">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8">
          <NavButton 
            active={currentView === AppView.MENU} 
            icon="fa-utensils" 
            label="Menu" 
            onClick={() => setCurrentView(AppView.MENU)} 
          />
          <div className="relative">
            <NavButton 
              active={currentView === AppView.CART} 
              icon="fa-shopping-bag" 
              label="Cart" 
              onClick={() => setCurrentView(AppView.CART)} 
            />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {totalItems}
              </span>
            )}
          </div>
          <NavButton 
            active={currentView === AppView.PROFILE} 
            icon="fa-user" 
            label="Profile" 
            onClick={() => setCurrentView(AppView.PROFILE)} 
          />
          <a 
            href="https://wa.me/6282279799988?text=Halo%20Adit,%20saya%20tertarik%20untuk%20diskusi%20lanjut%20tentang%20sistem%20ini."
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600 transition-colors"
          >
            <i className="fa-brands fa-whatsapp text-xl"></i>
            <span className="text-[10px] font-medium">WA</span>
          </a>
        </div>
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  icon: string;
  label: string;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors min-w-[50px] ${active ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <i className={`fa-solid ${icon} text-xl`}></i>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default App;

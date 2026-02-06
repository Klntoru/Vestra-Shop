
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_SALES_DATA } from '../constants';
import { getBusinessInsights } from '../services/geminiService';

interface AdminDashboardProps {
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoadingInsights(true);
      const res = await getBusinessInsights(MOCK_SALES_DATA);
      setInsights(res);
      setLoadingInsights(false);
    };
    fetchInsights();
  }, []);

  const totalRevenue = MOCK_SALES_DATA.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <h2 className="text-3xl font-bold text-slate-900">Sales Dashboard</h2>
          </div>
          <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold">Weekly</button>
            <button className="px-4 py-2 rounded-xl text-slate-500 text-sm font-bold">Monthly</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Omzet" value={`Rp ${(totalRevenue/1000000).toFixed(1)}M`} icon="fa-money-bill-trend-up" color="text-indigo-600" />
          <StatCard title="Total Pesanan" value="304" icon="fa-utensils" color="text-emerald-600" />
          <StatCard title="Rata-rata Order" value="Rp 85.5K" icon="fa-chart-pie" color="text-orange-600" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-bold text-slate-800 text-lg">Trend Penjualan</h4>
              <span className="text-xs font-bold text-slate-400">7 DAYS DATA</span>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_SALES_DATA}>
                  <defs>
                    <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                    formatter={(value: any) => [`Rp ${value.toLocaleString('id-ID')}`, 'Omzet']}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorAmt)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <i className="fa-solid fa-wand-magic-sparkles text-8xl"></i>
            </div>
            <h4 className="font-bold mb-8 flex items-center gap-3 text-lg">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-sparkles text-sm"></i>
              </div>
              Vestra AI Insights
            </h4>
            
            <div className="flex-1">
              {loadingInsights ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-4 bg-white/20 rounded-full animate-pulse" style={{ width: `${100 - (i*15)}%` }}></div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-6">
                  {insights.map((insight, idx) => (
                    <li key={idx} className="flex gap-4 text-sm leading-relaxed">
                      <div className="mt-1 w-2 h-2 rounded-full bg-white/40 shrink-0"></div>
                      <p className="opacity-90">{insight}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            
            <button className="mt-10 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-sm font-bold transition-all border border-white/20">
              Download Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: string; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
    <div className={`w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl ${color}`}>
      <i className={`fa-solid ${icon}`}></i>
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

export default AdminDashboard;

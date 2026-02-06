
import React, { useState } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';

interface MenuListProps {
  onAddToCart: (item: MenuItem) => void;
}

const MenuList: React.FC<MenuListProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = useState<'All' | 'Food' | 'Drink' | 'Dessert'>('All');

  const filteredItems = filter === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <div className="p-6 md:p-10">
      {/* Search & Categories */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-6 text-slate-900">Eksplorasi Rasa</h2>
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {['All', 'Food', 'Drink', 'Dessert'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                filter === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                : 'bg-white border border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical List */}
      <div className="space-y-4 max-w-4xl mx-auto">
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            className="bg-white rounded-2xl p-6 flex items-center justify-between border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300 group"
          >
            <div className="flex-1 pr-8">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-1">
                {item.description}
              </p>
              <div className="mt-2 text-base font-bold text-slate-900">
                Rp {item.price.toLocaleString('id-ID')}
              </div>
            </div>
            
            <button 
              onClick={() => onAddToCart(item)}
              className="h-12 w-12 sm:w-auto sm:px-6 bg-slate-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 border border-slate-100 group-hover:border-indigo-600"
            >
              <i className="fa-solid fa-plus text-xs"></i>
              <span className="hidden sm:inline text-sm">Tambah</span>
            </button>
          </div>
        ))}
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <i className="fa-solid fa-utensils text-4xl text-slate-200 mb-4"></i>
            <p className="text-slate-400">Menu tidak ditemukan dalam kategori ini.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuList;

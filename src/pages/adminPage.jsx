import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Header from '../components/header';

export default function AdminPage() {
  const location = useLocation();

  const isActive = (path) => 
    location.pathname === path 
      ? "bg-blue-600/20 text-blue-400 border-r-2 border-blue-500 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]" 
      : "text-gray-400 hover:text-white hover:bg-white/5";

  return (
    <div className="min-h-screen bg-[#060606] text-white flex flex-col relative">
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="/assets/bg/admin-bg.jpg" 
          className="w-full h-full object-cover opacity-10" 
          alt="" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <div className="flex flex-1 pt-32 overflow-hidden">
          <aside className="w-72 bg-black/40 backdrop-blur-md border-r border-white/5 sticky top-32 h-[calc(100vh-128px)] z-20 flex flex-col">
            <div className="p-8 flex-1">
              <div className="mb-10">
                <h2 className="text-xs font-black tracking-[0.2em] text-blue-500 uppercase">Dashboard</h2>
                <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mt-1">Isuri Technologies</p>
              </div>

              <nav className="space-y-1">
                <Link to="/admin/all-products" className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${isActive('/admin/all-products')}`}>
                  <span className="opacity-70">📦</span>
                  <span className="text-xs font-black uppercase tracking-widest">Manage Stock</span>
                </Link>
                <Link to="/admin/add-product" className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${isActive('/admin/add-product')}`}>
                  <span className="opacity-70">➕</span>
                  <span className="text-xs font-black uppercase tracking-widest">Add Product</span>
                </Link>
                <div className="pt-8 mt-8 border-t border-white/5">
                  <Link to="/admin/orders" className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${isActive('/admin/orders')}`}>
                    <span className="opacity-70">📑</span>
                    <span className="text-xs font-black uppercase tracking-widest">Orders</span>
                  </Link>
                </div>
              </nav>
            </div>
            <div className="p-8 border-t border-white/5">
              <Link to="/products" className="text-[10px] font-bold text-gray-500 hover:text-white transition uppercase tracking-[0.2em] flex items-center gap-2">← Exit to Store</Link>
            </div>
          </aside>

          <main className="flex-1 overflow-y-auto">
            <div className="max-w-5xl mx-auto p-12">
              <Outlet /> 
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
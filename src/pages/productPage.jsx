import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/header';
import toast from 'react-hot-toast';

// This pulls your Render URL from Vercel's environment variables
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      // Updated the URL to use the dynamic API_URL variable
      const res = await axios.get(`${API_URL}/api/products`);
      setProducts(res.data);
    } catch (err) { 
      console.error(err); 
      toast.error("Failed to load inventory");
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  return (
    <div className="min-h-screen w-full relative text-white bg-black">
      <Header />
      
      {/* FIXED BACKGROUND LAYER */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/products-bg.jpg" 
          className="w-full h-full object-cover opacity-30" 
          alt="Products Background" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      {/* PRODUCT LIST CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto pt-40 pb-20 px-6">
        <div className="grid gap-6">
          {products.map((item) => (
            <div 
              key={item._id} 
              onClick={() => navigate(`/product/${item._id}`)}
              className="flex items-center justify-between p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] group hover:border-blue-500/40 hover:bg-white/10 transition-all cursor-pointer shadow-2xl"
            >
              <div className="flex items-center gap-8">
                <div className="w-24 h-24 bg-black/40 rounded-3xl p-4 border border-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-all">
                  <img src={item.image} className="max-w-full max-h-full object-contain" alt={item.name} />
                </div>
                <div>
                  <h3 className="text-2xl font-black italic tracking-tighter text-white group-hover:text-blue-400 transition-colors">{item.name}</h3>
                  <p className="text-blue-500 text-xs font-black uppercase tracking-[0.3em] mt-2">{item.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-12 pr-4">
                {/* Updated currency to LKR to match your local business */}
                <span className="text-3xl font-black italic tracking-tighter">LKR {item.price?.toLocaleString()}</span>
                <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] group-hover:translate-x-2 transition-transform">
                  View Specs →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
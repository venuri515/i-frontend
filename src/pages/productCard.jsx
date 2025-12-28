import React from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function ProductCard({ item }) {
  const addToCart = () => {
    // 1. Get existing cart
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    
    // 2. Add new item
    cart.push(item);
    
    // 3. Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // 4. Trigger Glass Notification
    toast.success(`${item.name} added to build!`, {
      icon: '🚀',
      duration: 2000,
    });
  };

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-container p-4 rounded-3xl group transition-all duration-500"
    >
      {/* Product Image Wrapper */}
      <div className="relative overflow-hidden rounded-2xl mb-4 h-48 bg-black/40">
        <img 
          src={item.image || '/default.jpg'} 
          alt={item.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        {item.stock < 5 && (
          <span className="absolute top-2 left-2 bg-red-500 text-[10px] font-bold px-2 py-1 rounded-full">
            Low Stock
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold truncate">{item.name}</h3>
        <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
          {item.description || 'High-performance component.'}
        </p>
        
        <div className="flex justify-between items-center pt-4">
          <span className="text-xl font-black text-cyan-400">
            ${item.price.toLocaleString()}
          </span>
          <button 
            onClick={addToCart}
            className="bg-white/10 hover:bg-white text-white hover:text-black p-3 rounded-xl transition-all border border-white/10 active:scale-90"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
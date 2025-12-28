import React, { useState, useEffect } from 'react';
import Header from '../components/header';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Load items and sync state with localStorage
  const loadCart = () => {
    const items = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(items);
  };

  useEffect(() => {
    loadCart();
    // Listen for updates from other components to keep count in sync
    window.addEventListener('cartUpdate', loadCart);
    return () => window.removeEventListener('cartUpdate', loadCart);
  }, []);

  // Remove a specific item and notify the Header
  const removeItem = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1); 
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    
    // Notify Header to update badge immediately
    window.dispatchEvent(new Event('cartUpdate'));
    toast.success("Removed from Build");
  };

  // Redirect to the information form instead of placing order immediately
  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      return toast.error("Your cart is empty!");
    }
    navigate("/checkout-details"); 
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + Number(item.price), 0);
  };

  return (
    <div className="min-h-screen w-full relative text-white bg-black">
      <Header />
      
      {/* BACKGROUND LAYER: Targeting public/cart-bg.jpg */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/cart-bg.jpg" 
          className="w-full h-full object-cover opacity-30" 
          alt="Cart Background" 
          onError={(e) => console.log("Check if cart-bg.jpg is in the public folder")}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto pt-40 pb-20 px-6">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[40px] shadow-2xl">
          <h2 className="text-4xl font-black mb-10 italic">
            Your <span className="text-blue-500">Build Cart</span>
          </h2>

          <div className="space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-6 bg-black/40 rounded-3xl border border-white/5 group hover:border-blue-500/30 transition-all">
                  <div className="flex items-center gap-6">
                    <img src={item.image} className="w-16 h-16 object-contain" alt="" />
                    <div>
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{item.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="font-black text-xl text-blue-400">${item.price}</span>
                    <button 
                      onClick={() => removeItem(index)}
                      className="text-red-500 text-xs font-bold uppercase hover:text-white transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-600 uppercase font-bold tracking-[0.3em] mb-6">Your cart is empty</p>
                <button 
                    onClick={() => navigate("/products")}
                    className="text-blue-500 font-bold uppercase text-xs hover:underline"
                >
                    ← Browse Hardware
                </button>
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1 text-gray-400">Estimated Total</p>
                <p className="text-5xl font-black italic text-white">${calculateTotal().toLocaleString()}</p>
              </div>
              <button 
                onClick={handleProceedToCheckout}
                className="bg-cyan-500 hover:bg-white text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-500/20 active:scale-95"
              >
                Checkout Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
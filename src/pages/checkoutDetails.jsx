import React, { useState } from 'react';
import Header from '../components/header';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function CheckoutDetails() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('cod'); // Default to Cash on Delivery
  const [formData, setFormData] = useState({
    fullName: '', address: '', phone: ''
  });

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (method === 'card') {
      // In a real app, you would redirect to Stripe/PayPal here
      toast.error("Online payment gateway is under maintenance. Please use COD.");
      return;
    }

    const orderData = {
      customer: formData,
      items: cart,
      total: total,
      paymentMethod: method,
      date: new Date().toISOString()
    };

    console.log("Order Finalized:", orderData);
    toast.success("Order Placed Successfully via COD!");
    
    // Clear cart and redirect home
    localStorage.removeItem("cart");
    window.dispatchEvent(new Event('cartUpdate'));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      <Header />
      <div className="fixed inset-0 -z-10 opacity-20">
        <img src="/cart-bg.jpg" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="max-w-2xl mx-auto pt-40 px-6 pb-20">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[40px] shadow-2xl">
          <h2 className="text-3xl font-black mb-8 italic text-blue-500">Delivery Information</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <input 
              required placeholder="Full Name"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
            <textarea 
              required placeholder="Delivery Address"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500 h-32 resize-none"
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
            <input 
              required type="tel" placeholder="Telephone Number"
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500"
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />

            <div className="pt-6 border-t border-white/10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  type="button"
                  onClick={() => setMethod('cod')}
                  className={`p-4 rounded-xl font-bold uppercase text-xs border transition-all ${method === 'cod' ? 'bg-blue-600 border-blue-600' : 'bg-black/40 border-white/10 text-gray-400'}`}
                >
                  Cash on Delivery
                </button>
                <button 
                  type="button"
                  onClick={() => setMethod('card')}
                  className={`p-4 rounded-xl font-bold uppercase text-xs border transition-all ${method === 'card' ? 'bg-blue-600 border-blue-600' : 'bg-black/40 border-white/10 text-gray-400'}`}
                >
                  Card Payment
                </button>
              </div>
            </div>

            <div className="bg-blue-600/10 p-6 rounded-2xl border border-blue-600/20 mt-8">
              <div className="flex justify-between items-center">
                <span className="font-bold uppercase text-xs tracking-widest">Grand Total</span>
                <span className="text-3xl font-black italic">${total.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full bg-cyan-500 hover:bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-500/20">
              Confirm Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
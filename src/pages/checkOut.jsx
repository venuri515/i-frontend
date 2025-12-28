import React, { useState, useEffect } from 'react';
import Header from '../components/header';
import { getCart, getCartTotal } from '../utils/cart';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// This pulls the Render URL from your Vercel settings
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function CheckOut() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const cartItems = getCart();
    if (cartItems.length === 0) {
      navigate('/products');
    }
    setItems(cartItems);
  }, [navigate]);

  const handlePlaceOrder = async () => {
    if (!token) {
      alert("Please login to place an order");
      navigate('/login');
      return;
    }

    setLoading(true);

    const orderData = {
      email: user.email,
      orderedItems: items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.images ? item.images[0] : "" 
      })),
      total: getCartTotal()
    };

    try {
      // Corrected API call using the dynamic URL
      await axios.post(`${API_URL}/api/orders`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      localStorage.removeItem("cart"); // Clear cart only on success
      alert("Order placed successfully!");
      navigate('/');
    } catch (err) {
      console.error("Order failed:", err);
      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <div className="max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Left: Shipping Details */}
        <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold mb-6">Confirm Shipping</h2>
          <div className="space-y-4">
            <div>
              <label className="text-gray-500 text-sm">Customer Name</label>
              <p className="text-lg font-medium">{user?.firstName} {user?.lastName}</p>
            </div>
            <div>
              <label className="text-gray-500 text-sm">Contact Email</label>
              <p className="text-lg font-medium">{user?.email}</p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400 italic">Shipping is currently restricted to island-wide delivery in Sri Lanka.</p>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white/5 p-8 rounded-2xl border border-blue-500/20">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>{item.name} (x{item.quantity})</span>
                <span>LKR {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-white/10 pt-4 mb-8">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-cyan-400">LKR {getCartTotal().toLocaleString()}</span>
            </div>
          </div>

          <button 
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? "Processing..." : "Place Order Now"}
          </button>
        </div>

      </div>
    </div>
  );
}
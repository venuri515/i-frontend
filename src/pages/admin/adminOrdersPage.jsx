import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

// Use the Render URL from Vercel's environment variables
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Retrieve token for authorized access
    const token = localStorage.getItem("token");

    // Fetch orders from your production backend
    axios.get(`${API_URL}/api/orders`, {
      headers: { Authorization: `Bearer ${token}` } // Send token in header
    })
      .then(res => setOrders(res.data))
      .catch(err => {
        console.error("Error fetching orders:", err);
      });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="glass-container p-8 rounded-[2rem] text-white"
    >
      <h2 className="text-3xl font-black mb-8 text-cyan-400 italic">Customer <span className="text-white">Orders</span></h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-gray-400 text-sm uppercase tracking-widest">
              <th className="py-4 px-2">Order ID</th>
              <th className="py-4 px-2">Customer</th>
              <th className="py-4 px-2">Total</th>
              <th className="py-4 px-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-10 text-center text-gray-500 italic">No orders found in the database.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-4 px-2 font-mono text-xs text-blue-400">#{order._id.slice(-6)}</td>
                  <td className="py-4 px-2">
                    <div className="text-sm font-bold">{order.customerName || order.email}</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{new Date(order.createdAt).toLocaleDateString()}</div>
                  </td>
                  {/* Updated currency to LKR for your store */}
                  <td className="py-4 px-2 font-bold text-cyan-400">LKR {order.totalAmount?.toLocaleString() || order.total?.toLocaleString()}</td>
                  <td className="py-4 px-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      order.status === 'Delivered' || order.status === 'completed' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
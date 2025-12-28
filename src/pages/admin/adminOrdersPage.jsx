import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Fetch orders from your backend
    axios.get("http://localhost:5000/api/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="glass-container p-8 rounded-[2rem]"
    >
      <h2 className="text-3xl font-black mb-8 text-cyan-400">Customer Orders</h2>
      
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
            {orders.map((order) => (
              <tr key={order._id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="py-4 px-2 font-mono text-xs text-blue-400">#{order._id.slice(-6)}</td>
                <td className="py-4 px-2">
                  <div className="text-sm font-bold">{order.customerName}</div>
                  <div className="text-[10px] text-gray-500">{order.email}</div>
                </td>
                <td className="py-4 px-2 font-bold text-cyan-400">${order.totalAmount}</td>
                <td className="py-4 px-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                    order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {order.status || 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Use the Render URL if available, otherwise fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // Retrieve token
        
        // Updated the URL to use the dynamic API_URL variable
        const res = await axios.get(`${API_URL}/api/orders`, {
          headers: { Authorization: `Bearer ${token}` } // Send token in header
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-white">
      <h2 className="text-2xl font-bold mb-6 italic">Customer <span className="text-blue-500">Orders</span></h2>
      <div className="space-y-4">
        {orders.length === 0 ? (
          <p className="text-gray-500 text-sm italic">No orders found in the database.</p>
        ) : (
          orders.map(order => (
            <div key={order._id} className="p-4 bg-black/40 rounded-xl flex justify-between items-center border border-white/5">
              <div className="flex flex-col">
                <span className="font-bold">{order.customerName || order.email}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <span className="text-blue-400 font-black">LKR {order.totalAmount?.toLocaleString() || order.total?.toLocaleString()}</span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${order.status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                {order.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
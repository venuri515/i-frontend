import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // Retrieve token
        const res = await axios.get("http://localhost:5000/api/orders", {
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
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <h2 className="text-2xl font-bold mb-6">Customer Orders</h2>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order._id} className="p-4 bg-black/40 rounded-xl flex justify-between">
            <span>{order.customerName}</span>
            <span className="text-blue-400 font-bold">${order.totalAmount}</span>
            <span className="text-gray-500">{order.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

// Use the Render URL from Vercel's environment variables
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminAllProducts() {
  const [products, setProducts] = useState([]);
  
  // ROLE SECURITY CHECK
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token"); // Retrieve token for secure deletion
  const isAdmin = user && user.role === "admin";

  const fetchProducts = async () => {
    try {
      // Updated to use the dynamic API_URL
      const res = await axios.get(`${API_URL}/api/products`);
      setProducts(res.data);
    } catch (err) { 
      console.error(err); 
      toast.error("Failed to load inventory for admin panel");
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!isAdmin) return toast.error("Unauthorized: Admin privileges required.");
    
    if (window.confirm("Permanently delete this hardware?")) {
      try {
        // Added the dynamic URL and the Authorization header for security
        await axios.delete(`${API_URL}/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Inventory Updated");
        fetchProducts();
      } catch (err) { 
        toast.error("Delete failed: Verify your admin token."); 
      }
    }
  };

  return (
    <div className="grid gap-4">
      {products.map((item) => (
        <div key={item._id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <img src={item.image} className="w-12 h-12 object-contain" alt="" />
            <div>
              <p className="font-bold text-white">{item.name}</p>
              <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">{item.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-bold text-white pr-4">LKR {item.price?.toLocaleString()}</span>
            
            {/* ONLY RENDER ADMIN ACTIONS IF ROLE IS ADMIN */}
            {isAdmin && (
              <div className="flex gap-4">
                <Link to={`/admin/edit-product/${item._id}`} className="text-blue-500 text-xs font-bold uppercase hover:text-white transition">Edit</Link>
                <button onClick={() => handleDelete(item._id)} className="text-red-500 text-xs font-bold uppercase hover:text-white transition">Delete</button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

// This pulls your Render URL from Vercel's environment variables
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminEditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', price: '', category: '', stock: '', description: '' 
  });

  useEffect(() => {
    const fetchItem = async () => {
      try {
        // Updated the URL to use the dynamic API_URL variable
        const res = await axios.get(`${API_URL}/api/products/${id}`);
        setFormData(res.data);
      } catch (err) { 
        toast.error("Could not load data"); 
      }
    };
    fetchItem();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Updated the URL to use the dynamic API_URL variable
      await axios.put(`${API_URL}/api/products/${id}`, formData);
      toast.success("Hardware Catalog Updated!");
      navigate("/admin/all-products");
    } catch (err) { 
      toast.error("Update failed"); 
    }
  };

  return (
    <div className="bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-xl max-w-2xl mx-auto text-white">
      <h2 className="text-2xl font-black mb-8 italic">Edit <span className="text-blue-500">Component</span></h2>
      <form onSubmit={handleUpdate} className="space-y-6">
        <div>
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Product Name</label>
          <input 
            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 transition-all outline-none" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Price (LKR)</label>
            <input 
              type="number" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none" 
              value={formData.price} 
              onChange={(e) => setFormData({...formData, price: e.target.value})} 
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Stock Level</label>
            <input 
              type="number" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none" 
              value={formData.stock} 
              onChange={(e) => setFormData({...formData, stock: e.target.value})} 
            />
          </div>
        </div>
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20">
          Save Changes
        </button>
      </form>
    </div>
  );
}
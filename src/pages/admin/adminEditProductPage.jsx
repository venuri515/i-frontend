import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function AdminEditProductPage() {
  const { id } = useParams(); // Retrieves ID from URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', price: '', category: '', stock: '', description: '' 
  });

  // Fetch current product details when page loads
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setFormData(res.data);
      } catch (err) { 
        toast.error("Could not load hardware details"); 
        console.error(err);
      }
    };
    fetchItem();
  }, [id]);

  // Handle PUT request to update the database
  const handleUpdate = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Updating catalog...");
    try {
      await axios.put(`http://localhost:5000/api/products/${id}`, formData);
      toast.success("Hardware Catalog Updated!", { id: loadingToast });
      navigate("/admin/all-products"); // Return to Manage Stock page
    } catch (err) { 
      toast.error("Update failed", { id: loadingToast });
    }
  };

  return (
    <div className="bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-xl max-w-2xl mx-auto shadow-2xl relative z-10">
      <h2 className="text-2xl font-black mb-8 italic tracking-tighter">
        Edit <span className="text-blue-500">Component</span>
      </h2>
      
      <form onSubmit={handleUpdate} className="space-y-6">
        <div>
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
            Product Name
          </label>
          <input 
            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 transition-all outline-none text-white" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
              Price ($)
            </label>
            <input 
              type="number" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none text-white" 
              value={formData.price} 
              onChange={(e) => setFormData({...formData, price: e.target.value})} 
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
              Stock Level
            </label>
            <input 
              type="number" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none text-white" 
              value={formData.stock} 
              onChange={(e) => setFormData({...formData, stock: e.target.value})} 
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
            Specifications / Description
          </label>
          <textarea 
            rows="4"
            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none text-white resize-none" 
            value={formData.description} 
            onChange={(e) => setFormData({...formData, description: e.target.value})} 
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 text-white"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
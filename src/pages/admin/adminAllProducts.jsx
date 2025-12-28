import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function AdminAllProducts() {
  const [products, setProducts] = useState([]);
  
  // ROLE SECURITY CHECK
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user && user.role === "admin";

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!isAdmin) return toast.error("Unauthorized: Admin privileges required.");
    if (window.confirm("Permanently delete this hardware?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        toast.success("Inventory Updated");
        fetchProducts();
      } catch (err) { toast.error("Delete failed"); }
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
            <span className="font-bold text-white pr-4">${item.price}</span>
            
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
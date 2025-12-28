import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/header';
import toast from 'react-hot-toast';

// Use the Render URL if available, otherwise fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Updated the URL to use the dynamic API_URL variable
    axios.get(`${API_URL}/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => toast.error("Could not load product"));
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Trigger the Header update
    window.dispatchEvent(new Event('cartUpdate'));
    toast.success("Added to Vault!");
  };

  if (!product) return null;

  return (
    <div className="min-h-screen bg-black text-white relative">
      <Header />
      <div className="fixed inset-0 -z-10 opacity-30">
        <img src="/products-bg.jpg" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="max-w-6xl mx-auto pt-40 px-6 flex flex-col md:flex-row gap-12">
        <div className="flex-1 bg-white/5 p-12 rounded-[40px] border border-white/10 backdrop-blur-xl">
          {/* Ensure this matches your schema: product.image or product.images[0] */}
          <img src={product.image || (product.images && product.images[0])} className="w-full h-96 object-contain" alt={product.name} />
        </div>
        
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl font-black italic tracking-tighter">{product.name}</h1>
          <p className="text-blue-400 font-bold uppercase tracking-[0.3em]">{product.category}</p>
          <p className="text-gray-400 leading-relaxed text-lg">{product.description}</p>
          <div className="text-4xl font-black">LKR {product.price?.toLocaleString()}</div>
          
          <button 
            onClick={addToCart}
            className="w-full bg-blue-600 py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20"
          >
            Add to Inventory
          </button>
        </div>
      </div>
    </div>
  );
}
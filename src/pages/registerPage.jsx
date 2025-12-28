import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

// This pulls your Render URL from Vercel's environment variables
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function RegisterPage() {
  const [formData, setFormData] = useState({ email: "", password: "", firstName: "", lastName: "" });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Updated the URL to use the dynamic API_URL variable
      await axios.post(`${API_URL}/api/users/register`, formData);
      toast.success("Profile Created Successfully!");
      navigate("/login");
    } catch (err) {
      toast.error("Registration Failed: Email may be in use.");
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 -z-10">
        <img src="/auth-bg.jpg" className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[40px] shadow-2xl">
          <h2 className="text-3xl font-black text-center mb-8 italic text-white">Create <span className="text-blue-500">Account</span></h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input 
                placeholder="First Name" 
                className="p-4 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-blue-500"
                onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
                required
              />
              <input 
                placeholder="Last Name" 
                className="p-4 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-blue-500"
                onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
                required
              />
            </div>
            <input 
              type="email" placeholder="Email Address" 
              className="w-full p-4 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-blue-500"
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required
            />
            <input 
              type="password" placeholder="Password" 
              className="w-full p-4 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-blue-500"
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required
            />
            <button className="w-full py-4 bg-blue-600 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all text-white">
              Initialize Profile
            </button>
          </form>
          <p className="mt-6 text-center text-xs text-gray-400 uppercase font-bold tracking-widest">
            Member? <Link to="/login" className="text-blue-400">Sign In Here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
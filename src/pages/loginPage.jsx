import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

// This uses your Render URL when live, or localhost when you are coding
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Updated the URL to use the dynamic API_URL variable
      const res = await axios.post(`${API_URL}/api/users/login`, { email, password });
      
      // Save user data and token for other pages like Checkout to use
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token); // Ensure you save the token here!
      
      toast.success(`Access Authorized: Welcome ${res.data.user.firstName}`);
      
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Authentication Failed");
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="/auth-bg.jpg" 
          className="w-full h-full object-cover" 
          alt=""
          onError={(e) => console.error("Verify auth-bg.jpg is in i-frontend/public/")}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[40px] shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-white italic tracking-tighter">ICM</h1>
            <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.3em] mt-1">Terminal Login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <input 
              type="email" placeholder="Email Address"
              className="w-full bg-black/50 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-blue-500/50 transition-all"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              type="password" placeholder="Password"
              className="w-full bg-black/50 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-blue-500/50 transition-all"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg transition-all active:scale-95">
              Authorize
            </button>
          </form>
          <p className="mt-8 text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            New User? <Link to="/register" className="text-blue-500 hover:underline">Register Profile</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
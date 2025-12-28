import React from 'react';
import Header from '../components/header';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google'; 
import { FcGoogle } from 'react-icons/fc'; 

export default function HomePage() {
  const navigate = useNavigate();

  const handleRestart = () => {
    localStorage.clear();
    window.location.reload();
  };

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      console.log("Login Success", codeResponse);
      navigate("/products");
    },
    onError: (error) => console.log('Login Failed:', error)
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden font-sans">
      <Header />
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          src="/bg.jpg" 
          className="w-full h-full object-cover" 
          alt="Tech Background" 
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000'}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-20 grid lg:grid-cols-2 gap-10 items-center min-h-[80vh]">
        
        {/* Left Side: Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start"
        >
          <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/20">
            Isuri Technologies
          </span>
          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6 italic tracking-tighter">
            Upgrade your <br/>
            <span className="text-blue-500">tech game</span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 max-w-md">
            Genuine parts. Reliable service. Zero drama. Your destination for elite hardware.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products" className="bg-cyan-500 hover:bg-cyan-400 text-black font-black py-4 px-10 rounded-xl transition-all shadow-lg shadow-cyan-500/40 active:scale-95 uppercase tracking-widest text-xs">
              Shop Products
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Auth Box */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full max-w-md lg:ml-auto"
        >
          <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[3rem] shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Initialize Session</h3>
              <button onClick={handleRestart} className="text-[9px] font-black uppercase tracking-tighter text-gray-600 hover:text-red-500 transition-colors">
                [ Restart ]
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <Link to="/login" className="bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl text-center font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                Login
              </Link>
              <Link to="/register" className="bg-white/5 hover:bg-white/10 py-4 rounded-2xl text-center font-black text-xs uppercase tracking-widest transition border border-white/10 active:scale-95">
                Sign Up
              </Link>
            </div>

            {/* NEW FORGOT PASSWORD LINK */}
            <div className="text-center mb-8">
              <Link to="/forgot-password" size="sm" className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 hover:text-white transition-colors duration-300">
                Forgot password?
              </Link>
            </div>

            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
              <div className="relative flex justify-center text-[9px] font-black uppercase tracking-[0.4em]"><span className="bg-[#121212] px-4 text-gray-600">Secure Access</span></div>
            </div>

            <button 
              onClick={() => login()} 
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 group"
            >
              <FcGoogle className="text-xl group-hover:scale-110 transition-transform" />
              <span className="text-xs font-black uppercase tracking-widest text-gray-300 group-hover:text-white">
                Continue with Google
              </span>
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
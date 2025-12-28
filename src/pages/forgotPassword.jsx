import React from 'react';
import { motion } from 'framer-motion';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Reset Password</h2>
        <p className="text-gray-400 text-sm mb-8">Enter your email and we'll send you a link to get back into your account.</p>
        
        <input type="email" placeholder="Email Address" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 outline-none transition mb-6" />
        
        <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition mb-4">
          Send Reset Link
        </button>
        
        <a href="/login" className="text-sm text-gray-500 hover:text-white">Back to Login</a>
      </motion.div>
    </div>
  );
}
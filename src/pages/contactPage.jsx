import React from 'react';
import Header from '../components/header';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      <Header />
      
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2 }}
          src="/contact-bg.jpg" 
          className="w-full h-full object-cover" 
          alt="Contact Background"
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2000'}
        />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-7xl font-black mb-6 leading-none">Let's Talk <br/><span className="text-blue-500">Hardware.</span></h1>
          <p className="text-gray-400 text-lg mb-10 max-w-md">
            Need a custom build quote or technical support? Our experts are standing by to help you optimize your setup.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center border border-blue-500/30">
                <span className="text-blue-400">📍</span>
              </div>
              <p className="text-gray-300">123 Tech Avenue, Colombo, Sri Lanka</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-600/20 rounded-full flex items-center justify-center border border-cyan-500/30">
                <span className="text-cyan-400">📞</span>
              </div>
              <p className="text-gray-300">+94 77 123 4567</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 outline-none transition" />
              <input type="text" placeholder="Last Name" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 outline-none transition" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 outline-none transition" />
            <textarea rows="4" placeholder="How can we help?" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-blue-500 outline-none transition"></textarea>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30">
              Send Message
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
import React from 'react';
import Header from '../components/header';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      <Header />
      
      {/* Background with Glass Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5 }}
          src="/about-bg.jpg" 
          className="w-full h-full object-cover" 
          alt="About Background" 
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000'}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]"></div>
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-40 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[2.5rem] shadow-2xl text-center"
        >
          <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Legacy</span>
          <h1 className="text-6xl font-black mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-400 to-cyan-300">
            About ICM
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-10">
            Founded in Sri Lanka, **Isuri Technologies (ICM)** was built on a simple promise: 
            to provide the local tech community with world-class hardware and transparent support. 
            We don't just sell components; we power your digital ambitions.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
              <h4 className="text-3xl font-bold text-blue-500 mb-1">100%</h4>
              <p className="text-gray-400 text-sm">Genuine Gear</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
              <h4 className="text-3xl font-bold text-blue-500 mb-1">7+ Yrs</h4>
              <p className="text-gray-400 text-sm">Tech Expertise</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
              <h4 className="text-3xl font-bold text-blue-500 mb-1">Local</h4>
              <p className="text-gray-400 text-sm">Islandwide Shipping</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
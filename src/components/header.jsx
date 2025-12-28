import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUserAlt } from 'react-icons/fa';

export default function Header() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const userJson = localStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  // Function to sync count with localStorage
  const updateCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCount();
    // Listen for the custom event we will dispatch
    window.addEventListener('cartUpdate', updateCount);
    return () => window.removeEventListener('cartUpdate', updateCount);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6">
      <nav className="max-w-7xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-8 py-4 flex justify-between items-center shadow-2xl">
        
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto object-contain" />
        </Link>

        <div className="flex items-center gap-8">
          <Link to="/" className="text-gray-300 hover:text-white transition font-medium">Home</Link>
          <Link to="/products" className="text-gray-300 hover:text-white transition font-medium">Products</Link>
          <Link to="/about" className="text-gray-300 hover:text-white transition font-medium">About</Link>
          <Link to="/contact" className="text-gray-300 hover:text-white transition font-medium">Contact</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative text-white hover:text-blue-400 transition text-xl">
            <FaShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-[10px] font-bold px-1.5 rounded-full animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <Link to={user.role === "admin" ? "/admin" : "/profile"} className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
              <FaUserAlt className="text-blue-400 text-xs" />
              <span className="text-[10px] text-white font-black uppercase tracking-widest">{user.firstName}</span>
            </Link>
          ) : (
            <Link to="/login" className="text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
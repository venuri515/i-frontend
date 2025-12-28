import React from 'react';
import { Link } from 'react-router-dom';
import { addToCart } from '../utils/cart';

export default function ProductCard({ item }) {
  
  const handleAddToCart = () => {
    addToCart(item);
    // You could replace this alert with a more modern toast notification later
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all group flex flex-col h-full">
      {/* Product Image Section */}
      <div className="h-48 w-full bg-gray-800 overflow-hidden relative">
        <img 
          src={item.images && item.images.length > 0 ? item.images[0] : "/default.jpg"} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-blue-600 text-[10px] text-white px-2 py-1 rounded-md uppercase font-bold tracking-wider">
            {item.category}
          </span>
        </div>
      </div>
      
      {/* Product Details Section */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-white truncate mb-1">
          {item.name}
        </h3>
        
        <p className="text-gray-400 text-xs line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>
        
        <div className="flex justify-between items-center mt-auto">
          <div className="flex flex-col">
            <span className="text-gray-500 text-[10px] uppercase">Price</span>
            <span className="text-xl font-bold text-white">
              LKR {item.price?.toLocaleString()}
            </span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors duration-200 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
        
        {/* Link to Detailed View */}
        <Link 
          to={`/product/${item.key}`} 
          className="block text-center text-[11px] text-gray-500 mt-4 hover:text-blue-400 transition-colors uppercase tracking-widest font-medium"
        >
          View Technical Specs
        </Link>
      </div>
    </div>
  );
}
import React from 'react';

export default function ViewOrderInfo({ order, onClose }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-[#111] border border-white/10 w-full max-w-lg rounded-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Items in {order.orderId}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white">✕</button>
        </div>
        
        <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
          {order.orderedItems.map((item, idx) => (
            <div key={idx} className="flex gap-4 items-center border-b border-white/5 pb-2">
              <img src={item.image} className="w-12 h-12 rounded object-cover" alt="" />
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-bold">LKR {item.price.toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 flex justify-between">
          <span className="text-gray-400">Total Charged</span>
          <span className="text-cyan-400 font-bold">LKR {order.total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onBack: () => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onBack }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFEB3B] flex flex-col">
      <div className="p-6 pt-12 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-gray-800">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Cart</h1>
      </div>

      <div className="flex-1 bg-white rounded-t-[40px] mt-4 p-8 flex flex-col">
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-4">
            <i className="fa-solid fa-basket-shopping text-6xl"></i>
            <p className="text-lg font-medium">Your cart is empty</p>
            <button 
              onClick={onBack}
              className="px-8 py-3 bg-yellow-400 text-gray-800 rounded-xl font-bold"
            >
              Shop Now
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto max-h-[60vh] no-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center bg-gray-50 rounded-xl p-1 shadow-inner">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-500"
                    >
                      <i className="fa-solid fa-minus text-xs"></i>
                    </button>
                    <span className="w-6 text-center font-bold text-gray-800">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-green-500"
                    >
                      <i className="fa-solid fa-plus text-xs"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-100 mt-auto">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-medium">Subtotal</span>
                <span className="text-2xl font-black text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full py-4 bg-[#FFEB3B] text-gray-800 font-bold rounded-2xl shadow-lg active:scale-[0.98] transition-transform">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;

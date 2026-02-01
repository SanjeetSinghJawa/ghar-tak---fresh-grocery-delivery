
import React, { useState, useCallback } from 'react';
import { Page, Product, CartItem } from './types';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Cart from './pages/Cart';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleSignup = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
    setCart([]);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} onGoToSignup={() => setCurrentPage('signup')} />;
      case 'signup':
        return <Signup onSignup={handleSignup} />;
      case 'home':
        return <Home 
          onAddToCart={addToCart} 
          onViewCart={() => setCurrentPage('cart')} 
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        />;
      case 'cart':
        return <Cart items={cart} onUpdateQuantity={updateQuantity} onBack={() => setCurrentPage('home')} />;
      case 'orders':
        return (
          <div className="min-h-screen bg-white p-8">
            <h1 className="text-2xl font-bold mb-4">Your Orders</h1>
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <i className="fa-solid fa-box-open text-5xl mb-4"></i>
              <p>No orders yet</p>
            </div>
          </div>
        );
      case 'account':
        return (
          <div className="min-h-screen bg-white p-8">
            <h1 className="text-2xl font-bold mb-8">Account</h1>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-gray-800">JD</div>
                <div>
                  <p className="font-bold">John Doe</p>
                  <p className="text-sm text-gray-500">john@example.com</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full py-4 text-red-500 font-bold bg-red-50 rounded-2xl"
              >
                Log Out
              </button>
            </div>
          </div>
        );
      default:
        return <Home onAddToCart={addToCart} onViewCart={() => setCurrentPage('cart')} cartCount={cart.length} />;
    }
  };

  const showNav = isLoggedIn && currentPage !== 'cart' && currentPage !== 'login' && currentPage !== 'signup';

  return (
    <div className="relative max-w-md mx-auto min-h-screen bg-white shadow-xl overflow-hidden">
      {renderPage()}
      {showNav && (
        <BottomNav activePage={currentPage} onNavigate={setCurrentPage} />
      )}
    </div>
  );
};

export default App;

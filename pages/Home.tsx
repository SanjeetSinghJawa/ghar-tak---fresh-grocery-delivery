
import React, { useEffect, useState } from 'react';
import { Logo, AppTitle } from '../components/Icons';
import { dataService } from '../services/dataService';
import { Product, Category, CartItem } from '../types';

interface HomeProps {
  onAddToCart: (product: Product) => void;
  onViewCart: () => void;
  cartCount: number;
}

const Home: React.FC<HomeProps> = ({ onAddToCart, onViewCart, cartCount }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [prodRes, catRes] = await Promise.all([
        dataService.getProducts(),
        dataService.getCategories()
      ]);
      setProducts(prodRes);
      setCategories(catRes);
      setLoading(false);
    };
    loadData();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-24 bg-white">
      {/* Header Section */}
      <div className="bg-[#FFEB3B] p-6 rounded-b-[40px] shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Logo className="w-10 h-10" />
            <AppTitle />
          </div>
          <button onClick={onViewCart} className="relative p-2 bg-white rounded-full shadow-sm">
            <i className="fa-solid fa-cart-shopping text-gray-700"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="Search for products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 pl-12 bg-white rounded-2xl shadow-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      <section className="p-6">
        <h2 className="text-xl font-bold mb-4">Shop by Category</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-green-600 text-2xl shadow-sm border border-gray-50">
                <i className={`fa-solid ${cat.icon}`}></i>
              </div>
              <span className="text-xs font-medium text-center text-gray-600 leading-tight">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="p-6 pt-0">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold">Recommended</h2>
          <button className="text-green-600 text-sm font-semibold">View all</button>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-48"></div>
             ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full aspect-square object-cover rounded-xl mb-3"
                />
                <h3 className="font-bold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">${product.price.toFixed(2)}</p>
                <button
                  onClick={() => onAddToCart(product)}
                  className="mt-auto bg-gray-50 text-gray-700 py-2 rounded-lg font-bold hover:bg-yellow-100 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

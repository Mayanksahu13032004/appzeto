import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search, ShoppingCart, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await api.get('/products');
      setProducts(data);
    };
    fetchProducts();
  }, []);

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === '' || p.category === category)
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">All Products</h1>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            <input 
              type="text" placeholder="Search product..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="border rounded-lg px-4 py-2" onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
          </select>
          <select className="border rounded-lg px-4 py-2" onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product._id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 border border-gray-100">
              <Link to={`/product/${product._id}`}>
                <img src={product.images[0]} alt={product.name} className="h-48 w-full object-contain mb-4" />
                <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
                <p className="text-xl font-bold text-blue-600 mt-1">${product.price}</p>
              </Link>
              <button className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-900 text-white py-2 rounded-lg hover:bg-black transition">
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
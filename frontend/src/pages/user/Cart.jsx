import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Cart = () => {
  // In a real app, this state would come from a CartContext or Redux
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Calculate totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const updateQty = (id, delta) => {
    setCartItems(prev => prev.map(item => 
      item._id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
    toast.success("Item removed from cart");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <ShoppingBag size={64} className="text-gray-300" />
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="bg-white p-4 rounded-2xl border flex items-center gap-4">
              <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-contain" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-400">{item.category}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center border rounded-lg overflow-hidden bg-gray-50">
                    <button onClick={() => updateQty(item._id, -1)} className="p-1 px-3 hover:bg-gray-100"><Minus size={14}/></button>
                    <span className="px-3 font-bold text-sm">{item.quantity}</span>
                    <button onClick={() => updateQty(item._id, 1)} className="p-1 px-3 hover:bg-gray-100"><Plus size={14}/></button>
                  </div>
                  <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                <p className="text-xs text-gray-400">${item.price} each</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-2xl border h-fit sticky top-24">
          <h3 className="text-xl font-bold mb-6">Price Details</h3>
          <div className="space-y-4 border-b pb-6">
            <div className="flex justify-between text-gray-600">
              <span>Price ({cartItems.length} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Charges</span>
              <span className="text-green-600 font-bold">FREE</span>
            </div>
          </div>
          <div className="flex justify-between items-center py-6 text-xl font-black">
            <span>Total Amount</span>
            <span className="text-blue-600">${subtotal.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-[#fb641b] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#e65a17] transition shadow-lg shadow-orange-100"
          >
            PROCEED TO CHECKOUT <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
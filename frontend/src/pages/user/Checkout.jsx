import React, { useState } from "react";
import api from "../../services/api";
import { CreditCard, Truck, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

const Checkout = ({ cartItems, totalAmount }) => {
  const [address, setAddress] = useState({ name: "", phone: "", address: "", city: "", pincode: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const orderData = {
      products: cartItems.map(item => ({ productId: item._id, quantity: item.qty, price: item.price })),
      totalAmount,
      shippingAddress: address
    };

    try {
      await api.post("/orders", orderData);
      toast.success("Order Placed Successfully!");
      // Logic to clear cart and redirect to 'My Orders'
    } catch (err) {
      toast.error("Checkout Failed");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Truck /> Shipping Information</h2>
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="p-3 border rounded-lg col-span-2" placeholder="Full Name" required onChange={e => setAddress({...address, name: e.target.value})} />
          <input className="p-3 border rounded-lg" placeholder="Phone Number" required onChange={e => setAddress({...address, phone: e.target.value})} />
          <input className="p-3 border rounded-lg" placeholder="City" required onChange={e => setAddress({...address, city: e.target.value})} />
          <input className="p-3 border rounded-lg col-span-2" placeholder="Full Address" required onChange={e => setAddress({...address, address: e.target.value})} />
          <input className="p-3 border rounded-lg" placeholder="Pincode" required onChange={e => setAddress({...address, pincode: e.target.value})} />
          <button disabled={isProcessing} className="col-span-2 mt-6 bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition">
            {isProcessing ? "Processing Payment..." : <><ShieldCheck size={20}/> Confirm Order & Pay</>}
          </button>
        </form>
      </div>

      <div className="bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-300">
        <h3 className="text-xl font-bold mb-6">Order Summary</h3>
        <div className="space-y-4 mb-6">
          {cartItems.map(item => (
            <div key={item._id} className="flex justify-between text-sm">
              <span className="text-gray-600">{item.name} (x{item.qty})</span>
              <span className="font-bold">${item.price * item.qty}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 flex justify-between items-center text-xl font-black">
          <span>Total Amount</span>
          <span className="text-indigo-600">${totalAmount}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
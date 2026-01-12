import React, { useState, useEffect } from "react";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { PackageOpen, Clock, CheckCircle } from "lucide-react";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const { user } = React.useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await api.get(`/orders/user/${user._id}`);
      setOrders(data);
    };
    fetchOrders();
  }, [user]);

  const getStatusColor = (status) => {
    if (status === "Delivered") return "bg-green-100 text-green-700";
    if (status === "Shipped") return "bg-blue-100 text-blue-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-8">Your Order History</h2>
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order._id} className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Order ID</p>
                <p className="font-mono text-sm">{order.orderId}</p>
              </div>
              <span className={`px-4 py-1 rounded-full text-xs font-black uppercase ${getStatusColor(order.orderStatus)}`}>
                {order.orderStatus}
              </span>
            </div>
            <div className="border-t pt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-bold text-gray-900">${order.totalAmount}</p>
                <p className="text-xs text-gray-400">{order.products.length} Items</p>
              </div>
              <div className="text-right text-xs text-gray-500">
                <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
import React, { useState, useEffect } from "react";
import api from "../../services/api";
import { ListChecks, Eye } from "lucide-react";
import toast from "react-hot-toast";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await api.get("/orders"); // Admin endpoint to get all
      setOrders(data);
    };
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { orderStatus: status });
      toast.success("Status Updated");
      // Refresh list
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (err) { toast.error("Update failed"); }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <h2 className="text-2xl font-black mb-8 flex items-center gap-2"><ListChecks /> Manage Orders</h2>
      <div className="bg-white rounded-2xl border shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b text-xs font-bold text-gray-500 uppercase">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.map(order => (
              <tr key={order._id}>
                <td className="px-6 py-4 font-mono text-sm">{order.orderId}</td>
                <td className="px-6 py-4 font-bold">${order.totalAmount}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${order.orderStatus === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {order.orderStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select 
                    className="border rounded px-2 py-1 text-sm outline-none"
                    value={order.orderStatus}
                    onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;
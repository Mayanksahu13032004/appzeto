import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";

const OrderReceipt = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (error) {
        toast.error("Failed to load order receipt");
      }
    };

    fetchOrder();
  }, [id]);

  if (!order) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading receipt...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white shadow mt-10 rounded">
      <h1 className="text-2xl font-bold mb-4">Order Receipt</h1>

      <p><b>Order ID:</b> {order._id}</p>
      <p><b>Status:</b> {order.orderStatus}</p>
      <p><b>Payment:</b> {order.paymentStatus}</p>

      <hr className="my-4" />

      {order.products.map((item, index) => (
        <div key={index} className="flex justify-between mb-2">
          <span>Product ID: {item.productId}</span>
          <span>Qty: {item.quantity}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      <hr className="my-4" />

      <p className="text-lg font-bold">
        Total: ₹{order.totalAmount}
      </p>

      <div className="mt-6">
        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderReceipt;

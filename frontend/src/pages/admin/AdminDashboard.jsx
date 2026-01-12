import React, { useEffect, useState } from "react";
import api from "../../services/api";
import {
  Package,
  ShoppingBag,
  DollarSign,
  Clock,
  LayoutDashboard
} from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 CREATE PRODUCT STATE
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: ""
  });
  const [images, setImages] = useState([]);

  // 🔹 FETCH ALL ADMIN DATA
  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const dashboardRes = await api.get("/admin/dashboard");
        const ordersRes = await api.get("/orders");
        const productsRes = await api.get("/products");

        setStats(dashboardRes.data);
        setOrders(ordersRes.data);
        setProducts(productsRes.data);
      } catch (error) {
        console.error("Admin API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  // 🔹 UPDATE ORDER STATUS
  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      const refreshedOrders = await api.get("/orders");
      setOrders(refreshedOrders.data);
    } catch (error) {
      alert("Failed to update order");
    }
  };

  // 🔹 CREATE PRODUCT
  const createProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(productData).forEach(([key, value]) =>
        formData.append(key, value)
      );
      images.forEach((img) => formData.append("images", img));

      await api.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Product created successfully");

      const refreshed = await api.get("/products");
      setProducts(refreshed.data);

      setProductData({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: ""
      });
      setImages([]);
    } catch (error) {
      alert("Failed to create product");
    }
  };

  // 🔹 DELETE PRODUCT
  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
      alert("Product deleted");
    } catch (error) {
      alert("Failed to delete product");
    }
  };

  // 🔹 UPDATE PRODUCT
  const updateProduct = async () => {
    try {
      await api.put(`/products/${editingProduct._id}`, editingProduct);
      const refreshed = await api.get("/products");
      setProducts(refreshed.data);
      setEditingProduct(null);
      alert("Product updated");
    } catch (error) {
      alert("Failed to update product");
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center font-bold text-blue-600">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <LayoutDashboard size={24} />
        </div>
        <h1 className="text-3xl font-black">Admin Dashboard</h1>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard title="Revenue" value={`₹${stats.revenue}`} icon={<DollarSign />} />
        <StatCard title="Orders" value={stats.orders} icon={<ShoppingBag />} />
        <StatCard title="Products" value={stats.products} icon={<Package />} />
        <StatCard title="Pending" value={stats.pendingOrders} icon={<Clock />} />
      </div>

      {/* CREATE PRODUCT */}
      <div className="bg-white p-6 rounded-xl shadow mb-12">
        <h2 className="text-xl font-bold mb-4">Create Product</h2>

        <form onSubmit={createProduct} className="grid grid-cols-2 gap-4">
          <input placeholder="Name" value={productData.name}
            onChange={e => setProductData({ ...productData, name: e.target.value })} />
          <input placeholder="Category" value={productData.category}
            onChange={e => setProductData({ ...productData, category: e.target.value })} />
          <input type="number" placeholder="Price" value={productData.price}
            onChange={e => setProductData({ ...productData, price: e.target.value })} />
          <input type="number" placeholder="Stock" value={productData.stock}
            onChange={e => setProductData({ ...productData, stock: e.target.value })} />
          <textarea className="col-span-2" placeholder="Description"
            value={productData.description}
            onChange={e => setProductData({ ...productData, description: e.target.value })} />
          <input type="file" multiple onChange={e => setImages([...e.target.files])}
            className="col-span-2" />
          <button className="col-span-2 bg-blue-600 text-white py-2 rounded">
            Create Product
          </button>
        </form>
      </div>

      {/* PRODUCTS TABLE */}
      <div className="bg-white p-6 rounded-xl shadow mb-12">
        <h2 className="text-xl font-bold mb-4">Products</h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">₹{p.price}</td>
                <td className="border p-2">{p.stock}</td>
                <td className="border p-2 flex gap-2">
                  <button
                    onClick={() => setEditingProduct(p)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT PRODUCT */}
      {editingProduct && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Edit Product</h2>
          <input value={editingProduct.name}
            onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })} />
          <input value={editingProduct.price}
            onChange={e => setEditingProduct({ ...editingProduct, price: e.target.value })} />
          <button onClick={updateProduct}
            className="bg-green-600 text-white px-4 py-2 rounded mt-2">
            Update Product
          </button>
        </div>
      )}
    </div>
  );
};

// 🔹 STAT CARD
const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-2xl border shadow-sm flex justify-between">
    <div>
      <p className="text-sm font-bold text-gray-400">{title}</p>
      <h3 className="text-3xl font-black">{value}</h3>
    </div>
    <div className="bg-blue-600 text-white p-3 rounded-xl">
      {icon}
    </div>
  </div>
);

export default AdminDashboard;

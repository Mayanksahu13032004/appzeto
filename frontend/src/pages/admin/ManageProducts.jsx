import React, { useState, useEffect } from "react";
import api from "../../services/api";
import { Plus, Trash2, Edit, Package, X } from "lucide-react";
import toast from "react-hot-toast";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "", price: "", category: "", stock: "" });
  const [images, setImages] = useState([]);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (err) { toast.error("Error loading products"); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    images.forEach(img => data.append("images", img));

    try {
      await api.post("/products", data);
      toast.success("Product created!");
      setShowForm(false);
      fetchProducts();
    } catch (err) { toast.error("Upload failed"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await api.delete(`/products/${id}`);
      fetchProducts();
      toast.success("Deleted");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2"><Package /> Manage Inventory</h2>
        <button onClick={() => setShowForm(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Add Product
        </button>
      </div>

      {/* Responsive Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4">Image</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map(p => (
              <tr key={p._id} className="hover:bg-gray-50">
                <td className="px-6 py-4"><img src={p.images[0]} className="w-12 h-12 rounded object-cover" /></td>
                <td className="px-6 py-4 font-medium">{p.name}</td>
                <td className="px-6 py-4 text-gray-500">{p.category}</td>
                <td className="px-6 py-4 font-bold text-gray-900">${p.price}</td>
                <td className="px-6 py-4">{p.stock}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button className="text-blue-500 p-2"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 p-2"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative">
            <button onClick={() => setShowForm(false)} className="absolute right-4 top-4"><X /></button>
            <h3 className="text-xl font-bold mb-6">New Product</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input type="text" placeholder="Product Name" required className="w-full p-2 border rounded" onChange={e => setFormData({...formData, name: e.target.value})} />
              <textarea placeholder="Description" required className="w-full p-2 border rounded" onChange={e => setFormData({...formData, description: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Price" required className="w-full p-2 border rounded" onChange={e => setFormData({...formData, price: e.target.value})} />
                <input type="number" placeholder="Stock" required className="w-full p-2 border rounded" onChange={e => setFormData({...formData, stock: e.target.value})} />
              </div>
              <input type="text" placeholder="Category" required className="w-full p-2 border rounded" onChange={e => setFormData({...formData, category: e.target.value})} />
              <input type="file" multiple onChange={e => setImages([...e.target.files])} className="w-full" />
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Upload Product</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
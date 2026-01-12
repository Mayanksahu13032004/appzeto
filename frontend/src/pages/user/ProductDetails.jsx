import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import { ShoppingCart, Star } from "lucide-react";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        toast.error("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // 🔹 BUY NOW → CREATE ORDER
const handleBuyNow = async () => {
  try {
    const res = await api.post("/orders", {
      products: [
        {
          productId: product._id,
          quantity: quantity,
          price: product.price
        }
      ],
      totalAmount: product.price * quantity,
      shippingAddress: {
        name: "Test User",
        phone: "9999999999",
        address: "Test Address",
        city: "Test City",
        pincode: "000000"
      }
    });

    toast.success("Order booked successfully!");

    // ✅ NAVIGATE TO ORDER RECEIPT PAGE
    navigate(`/order-receipt/${res.data._id}`);

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to book order"
    );
  }
};


  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-10 text-center">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <div className="flex flex-col md:flex-row gap-12">

        {/* LEFT: IMAGE GALLERY */}
        <div className="flex-1 space-y-4">
          <div className="aspect-square bg-white rounded-2xl border flex items-center justify-center p-4">
            <img
              src={product.images[activeImg]}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImg(index)}
                className={`w-20 h-20 border-2 rounded-lg overflow-hidden ${
                  activeImg === index
                    ? "border-blue-600"
                    : "border-transparent"
                }`}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: PRODUCT INFO */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <span className="text-blue-600 font-bold text-sm uppercase">
              {product.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-black text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-yellow-500">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <span className="text-gray-400 text-sm">(4.0)</span>
            </div>
          </div>

          <p className="text-4xl font-black text-gray-900">
            ₹{product.price}
          </p>

          <p className="text-gray-600 border-t border-b py-6">
            {product.description}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-xl overflow-hidden bg-gray-50">
              <button
                onClick={() =>
                  setQuantity(q => Math.max(1, q - 1))
                }
                className="px-4 py-3 font-bold"
              >
                -
              </button>

              <span className="px-6 py-3 font-bold text-lg w-16 text-center">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-4 py-3 font-bold"
              >
                +
              </button>
            </div>

            <p className="text-sm font-bold text-gray-400">
              Stock: {product.stock}
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button className="bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700">
              <ShoppingCart size={20} /> Add to Cart
            </button>

         <button
  onClick={handleBuyNow}
  className="bg-[#fb641b] text-white py-4 rounded-xl font-bold hover:bg-[#e65a17]"
>
  Buy Now
</button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

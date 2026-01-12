const ProductCard = ({ product }) => (
  <div className="border rounded p-4 shadow">
    <img
      src={product.images[0]}
      className="h-40 w-full object-cover"
    />
    <h3 className="font-bold mt-2">{product.name}</h3>
    <p>₹{product.price}</p>
  </div>
);

export default ProductCard;

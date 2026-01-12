// import { useEffect, useState } from "react";
// import { getProducts } from "../api/productApi";
// import ProductCard from "../components/ProductCard";
// import Navbar from "../components/Navbar";

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     getProducts().then(res => setProducts(res.data));
//   }, []);

//   return (
//     <>
//       <Navbar />
//       <div className="grid grid-cols-4 gap-4 p-6">
//         {products.map(p => (
//           <ProductCard key={p._id} product={p} />
//         ))}
//       </div>
//     </>
//   );
// };

// export default Products;

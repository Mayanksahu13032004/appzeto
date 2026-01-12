// import { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { getUserOrders } from "../api/orderApi";
// import Navbar from "../components/Navbar";

// const UserOrders = () => {
//   const { user } = useContext(AuthContext);
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     if (user) getUserOrders(user._id).then(res => setOrders(res.data));
//   }, [user]);

//   return (
//     <>
//       <Navbar />
//       <div className="p-6">
//         {orders.map(o => (
//           <div key={o._id} className="border p-4 mb-2">
//             <p>Order Status: {o.orderStatus}</p>
//             <p>Total: ₹{o.totalAmount}</p>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default UserOrders;

// import { useEffect, useState } from "react";
// import { getDashboardStats } from "../api/adminApi";
// import Navbar from "../components/Navbar";

// const AdminDashboard = () => {
//   const [stats, setStats] = useState({});

//   useEffect(() => {
//     getDashboardStats().then(res => setStats(res.data));
//   }, []);

//   return (
//     <>
//       <Navbar />
//       <div className="p-6 grid grid-cols-3 gap-4">
//         <div className="bg-white p-4 shadow">Products: {stats.products}</div>
//         <div className="bg-white p-4 shadow">Orders: {stats.orders}</div>
//         <div className="bg-white p-4 shadow">Revenue: ₹{stats.revenue}</div>
//       </div>
//     </>
//   );
// };

// export default AdminDashboard;

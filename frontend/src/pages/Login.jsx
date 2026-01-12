// import { useContext, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     const role = await login(email, password);
//     role === "admin" ? navigate("/admin") : navigate("/products");
//   };

//   return (
//     <div className="flex h-screen items-center justify-center">
//       <div className="bg-white p-6 shadow w-80">
//         <input
//           placeholder="Email"
//           className="border p-2 w-full mb-2"
//           onChange={e => setEmail(e.target.value)}
//         />
//         <input
//           placeholder="Password"
//           type="password"
//           className="border p-2 w-full mb-4"
//           onChange={e => setPassword(e.target.value)}
//         />
//         <button
//           onClick={handleLogin}
//           className="bg-blue-600 text-white w-full py-2"
//         >
//           Login
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Login;

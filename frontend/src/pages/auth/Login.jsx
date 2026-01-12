import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Mail, Lock, Loader2 } from 'lucide-react'; // Added Loader2 for better UX
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api'; // Ensure this path is correct
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

const { setUser } = useContext(AuthContext);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await api.post('/auth/login', { email, password });
    const { role, user } = res.data;

    const userData = {
      name: user?.name || "Admin",
      email,
      role
    };

    // ✅ SAVE TO LOCALSTORAGE
    localStorage.setItem("appzetoUser", JSON.stringify(userData));

    // ✅ UPDATE CONTEXT (NAVBAR AUTO UPDATES)
    setUser(userData);

    toast.success("Login successful");

    if (role === "admin" || email === "admin@appzeto.com") {
      navigate("/admin");
    } else {
      navigate("/");
    }

  } catch (error) {
    toast.error(error.response?.data?.message || "Invalid Email or Password");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50">
      <div className="bg-white rounded-2xl shadow-xl flex w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in duration-500">
        
        {/* Left Side: Branding */}
        <div className="hidden md:flex flex-col justify-center bg-blue-600 w-2/5 p-10 text-white">
          <h2 className="text-3xl font-bold mb-4">Login</h2>
          <p className="text-blue-100 text-lg leading-relaxed">
            Get access to your Orders, Wishlist and Recommendations
          </p>
          <div className="mt-auto opacity-80">
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" 
              alt="Login Graphic" 
              className="w-full"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-8 md:p-12 bg-white">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative border-b-2 border-gray-100 focus-within:border-blue-600 transition-all py-2">
              <Mail className="absolute left-0 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="Enter Email"
                className="w-full pl-8 outline-none bg-transparent text-gray-700"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="relative border-b-2 border-gray-100 focus-within:border-blue-600 transition-all py-2">
              <Lock className="absolute left-0 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="Enter Password"
                className="w-full pl-8 outline-none bg-transparent text-gray-700"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-4">
              <p className="text-[11px] text-gray-400 leading-tight">
                By continuing, you agree to Appzeto's <span className="text-blue-600">Terms of Use</span> and <span className="text-blue-600">Privacy Policy</span>.
              </p>
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#fb641b] text-white py-3.5 rounded-sm font-bold shadow-md hover:bg-[#e65a17] transition-all flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Login"}
              </button>
            </div>

            <div className="text-center pt-16">
              <Link to="/signup" className="text-blue-600 font-bold text-sm hover:underline">
                New to Appzeto? Create an account
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
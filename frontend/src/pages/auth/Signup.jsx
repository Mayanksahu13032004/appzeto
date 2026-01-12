import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ ONLY API CALL
      await api.post('/auth/signup', formData);

      toast.success("Account created! Please login.");
      navigate('/login');
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gray-50">
      <div className="bg-white rounded-2xl shadow-xl flex w-full max-w-4xl overflow-hidden">
        
        <div className="hidden md:flex flex-col justify-center bg-blue-600 w-2/5 p-10 text-white">
          <h2 className="text-3xl font-bold mb-4">Looks like you're new here!</h2>
          <p className="text-blue-100 text-lg">Sign up with your email address to get started</p>
          <div className="mt-auto opacity-50">
            <img
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png"
              alt="Signup Graphic"
            />
          </div>
        </div>

        <div className="flex-1 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative border-b-2 border-gray-200 py-2">
              <User className="absolute left-0 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Enter Full Name"
                className="w-full pl-8 outline-none bg-transparent"
                required
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="relative border-b-2 border-gray-200 py-2">
              <Mail className="absolute left-0 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="Enter Email Address"
                className="w-full pl-8 outline-none bg-transparent"
                required
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="relative border-b-2 border-gray-200 py-2">
              <Lock className="absolute left-0 text-gray-400" size={18} />
              <input
                type="password"
                placeholder="Set Password"
                className="w-full pl-8 outline-none bg-transparent"
                required
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-[#fb641b] text-white py-3 rounded-sm font-bold disabled:bg-gray-400"
            >
              {loading ? "Creating Account..." : "CONTINUE"}
            </button>

            <div className="text-center pt-6">
              <Link
                to="/login"
                className="bg-white text-blue-600 shadow-md border w-full block py-3 font-bold text-sm"
              >
                Existing User? Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black text-blue-600 tracking-tighter">APPZETO</Link>
        
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="text-gray-600 font-medium hover:text-blue-600 hidden md:block">Shop</Link>
          
          {user?.role === 'admin' ? (
            <Link to="/admin" className="flex items-center gap-1 text-purple-600 font-bold"><LayoutGrid size={18}/> Admin</Link>
          ) : (
            <Link to="/cart" className="relative text-gray-600"><ShoppingCart /> <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span></Link>
          )}

          {user ? (
            <button onClick={logout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><LogOut /></button>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
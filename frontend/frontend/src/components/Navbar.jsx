import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, LogOut, LayoutDashboard, Package, Users, ClipboardList } from 'lucide-react'; // Naye icons
import { useLogoutMutation } from '../redux/userSlice'; 
import { logout } from '../redux/authSlice'; 

const Navbar = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap(); 
      dispatch(logout()); 
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-[#131921] text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight hover:text-orange-400 transition">
          ShopX<span className="text-orange-500">press</span>
        </Link>

        {/* Links Area */}
        <div className="flex gap-6 items-center">
          
          {/* 🚩 ADMIN SECTION (Sirf Admin ko dikhega) */}
          {userInfo && userInfo.isAdmin && (
            <div className="hidden lg:flex items-center gap-4 border-x px-4 border-gray-700">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-wider">Admin:</span>
              <Link to='/admin/productlist' className="flex items-center gap-1 text-xs hover:text-orange-400 transition">
                <Package size={14}/> Products
              </Link>
              <Link to='/admin/orderlist' className="flex items-center gap-1 text-xs hover:text-orange-400 transition">
                <ClipboardList size={14}/> Orders
              </Link>
              <Link to='/admin/userlist' className="flex items-center gap-1 text-xs hover:text-orange-400 transition">
                <Users size={14}/> Users
              </Link>
            </div>
          )}

          {/* User Profile / Logout */}
          {userInfo ? (
            <div className="flex items-center gap-4 border-r pr-4 border-gray-700">
              <Link to='/profile' className="flex flex-col items-start leading-tight hover:text-orange-400">
                <span className="text-[10px] text-gray-400">Hello,</span>
                <span className="text-sm font-bold">{userInfo.name}</span>
              </Link>
              <button 
                onClick={logoutHandler} 
                className="flex items-center gap-1 text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition font-medium"
              >
                <LogOut size={16}/> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1 hover:text-orange-400 transition">
              <User size={20}/> 
              <div className="flex flex-col items-start leading-tight">
                <span className="text-[10px] text-gray-400">Hello, Sign in</span>
                <span className="text-sm font-bold">Account</span>
              </div>
            </Link>
          )}

          {/* Cart */}
          <Link to="/cart" className="flex items-center gap-1 relative hover:text-orange-400 transition">
            <div className="relative">
               <ShoppingCart size={26}/>
               {cartItems.length > 0 && (
                 <span className="absolute -top-2 -right-2 bg-orange-500 text-black font-bold rounded-full h-5 w-5 flex items-center justify-center text-[11px]">
                   {cartItems.reduce((a, c) => a + (Number(c.qty) || 0), 0)}
                 </span>
               )}
            </div>
            <span className="font-bold hidden md:inline mt-2">Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
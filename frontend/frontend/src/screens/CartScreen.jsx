import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'; // 🚩 useNavigate add kiya
import { removeFromCart } from '../redux/cartSlice.js';
import { Trash2 } from 'lucide-react';

const CartScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // 🚩 Navigate initialize kiya

  const { cartItems } = useSelector((state) => state.cart);

  // 🚩 Checkout handle karne ke liye function
  const checkoutHandler = () => {
    // Agar login hai toh shipping par bhejega, nahi toh login par
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold mb-6 border-b pb-4">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="bg-blue-50 p-4 rounded text-blue-800">
            Your cart is empty. <Link to="/" className="underline font-bold">Go Back</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                <div className="flex-1 ml-4">
                  <Link to={`/product/${item._id}`} className="text-lg font-bold text-blue-600 hover:underline">{item.name}</Link>
                  <p className="text-gray-600 font-bold">${Number(item.price).toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => dispatch(removeFromCart(item._id))}
                  className="text-red-500 hover:bg-red-50 p-2 rounded"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Subtotal Section */}
      <div className="bg-white p-6 rounded-lg shadow-md border h-fit">
        {/* items ki total quantity dikhayenge */}
        <h2 className="text-xl font-bold mb-4">
          Subtotal ({cartItems.reduce((acc, item) => acc + (Number(item.qty) || 1), 0)}) items
        </h2>
        <p className="text-2xl font-bold mb-6">
          Total: $
          {cartItems
            .reduce((acc, item) => acc + (Number(item.qty) || 1) * (Number(item.price) || 0), 0)
            .toFixed(2)}
        </p>
        <button 
          onClick={checkoutHandler} // 🚩 Button click par function chalega
          disabled={cartItems.length === 0}
          className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black py-3 rounded-full font-bold shadow-sm disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
        >
          Proceed to Buy
        </button>
      </div>
    </div>
  );
};

export default CartScreen;
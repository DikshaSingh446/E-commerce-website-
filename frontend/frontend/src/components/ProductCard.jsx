import React from 'react';
import { Link } from 'react-router-dom';
import Rating from './Rating.jsx';
import { ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice.js';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-white p-5 flex flex-col shadow-md rounded-lg hover:scale-105 transition-transform duration-300 border border-gray-100">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} className="h-48 w-full object-contain mb-4" />
      </Link>
      
      <div className="flex-grow">
        <Link to={`/product/${product._id}`}>
          <h4 className="font-bold text-gray-800 line-clamp-2 hover:text-orange-600 transition">{product.name}</h4>
        </Link>
        <Rating value={product.rating} text={`${product.numReviews} reviews`} />
        <h3 className="text-xl font-bold mt-2 text-gray-900">${product.price}</h3>
      </div>

      <button 
        onClick={() => dispatch(addToCart(product))}
        className="mt-4 w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black py-2 rounded-md font-bold flex justify-center items-center gap-2 shadow-sm active:ring-2 active:ring-yellow-500"
      >
        <ShoppingCart size={18} /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
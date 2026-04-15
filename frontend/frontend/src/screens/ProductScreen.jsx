import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetProductDetailsQuery } from '../redux/productSlice'; // 🚩 Asli data ke liye hook
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductScreen = () => {
  const { id: productId } = useParams();

  // 🚩 Database se product ki details fetch kar rahe hain
  const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Link to="/" className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-xl mb-6 inline-block font-bold transition">
        ← Go Back
      </Link>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
      ) : (
        <div className="grid md:grid-cols-2 gap-12 mt-6">
          {/* Product Image Section */}
          <div className="bg-white p-8 flex justify-center border rounded-3xl shadow-sm overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-h-[500px] object-contain hover:scale-105 transition duration-300" 
            />
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-sm text-gray-400 mb-6 font-mono italic">Category: {product.category}</p>

            <div className="border-y border-gray-100 py-6 mb-6">
              <span className="text-3xl font-black text-orange-600">${product.price}</span>
              <p className="text-sm text-green-600 font-bold mt-1">In Stock: {product.countInStock}</p>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-gray-800 mb-2">About this item:</h3>
              <p className="text-gray-600 leading-relaxed italic">
                {product.description}
              </p>
            </div>

            <button 
              disabled={product.countInStock === 0}
              className="w-full md:w-max bg-[#ffd814] px-16 py-4 rounded-2xl font-black shadow-lg shadow-yellow-200/50 hover:bg-[#f7ca00] active:scale-95 transition disabled:bg-gray-200 disabled:shadow-none"
            >
              {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductScreen;
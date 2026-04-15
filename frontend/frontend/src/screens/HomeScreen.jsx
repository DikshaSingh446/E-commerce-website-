
import React from 'react';
import { useGetProductsQuery } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Message from '../components/Message';

const HomeScreen = () => {
  // Redux Toolkit Query se data fetch karna
  const { data: products, isLoading, error } = useGetProductsQuery();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Latest Products</h1>

      {isLoading ? (
        <Loader /> // Jab tak data load ho raha hai
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error || 'Something went wrong!'}
        </Message>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
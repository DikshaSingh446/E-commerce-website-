import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../redux/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const ShippingScreen = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(shippingAddress?.country || '');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <CheckoutSteps step1 step2 />
      <h1 className="text-2xl font-bold mb-6">Shipping Address</h1>
      
      <form onSubmit={submitHandler} className="space-y-4 bg-white p-6 shadow-md rounded-lg border">
        <div>
          <label className="block text-gray-700">Address</label>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1 focus:border-orange-500 outline-none"
            placeholder="Enter address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">City</label>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1 focus:border-orange-500 outline-none"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Postal Code</label>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1 focus:border-orange-500 outline-none"
            placeholder="Enter postal code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Country</label>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1 focus:border-orange-500 outline-none"
            placeholder="Enter country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black font-bold py-2 rounded shadow transition"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
};

export default ShippingScreen;
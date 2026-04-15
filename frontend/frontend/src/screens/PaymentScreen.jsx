import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../redux/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import { CreditCard, Wallet, Truck } from 'lucide-react'; // Icons for better UI

const PaymentScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  // Agar shipping address empty hai, toh user ko aage nahi jaane dena
  useEffect(() => {
    if (!shippingAddress || !shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      {/* Progress Bar */}
      <CheckoutSteps step1 step2 step3 />
      
      <div className="mt-8 bg-white shadow-xl rounded-2xl border border-gray-100 p-8">
        <h1 className="text-2xl font-black mb-2 text-gray-900">Payment Method</h1>
        <p className="text-gray-500 mb-8 text-sm">Please select your preferred payment method to continue.</p>

        <form onSubmit={submitHandler} className="space-y-4">
          
          {/* Option 1: PayPal */}
          <div 
            onClick={() => setPaymentMethod('PayPal')}
            className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
              paymentMethod === 'PayPal' ? 'border-orange-500 bg-orange-50/50' : 'border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${paymentMethod === 'PayPal' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                <Wallet size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800">PayPal or Credit Card</p>
                <p className="text-xs text-gray-500">Fast and Secure global payment</p>
              </div>
            </div>
            <input
              type="radio"
              name="paymentMethod"
              value="PayPal"
              checked={paymentMethod === 'PayPal'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-5 h-5 accent-orange-500"
            />
          </div>

          {/* Option 2: Stripe (Future expansion) */}
          <div 
            onClick={() => setPaymentMethod('Stripe')}
            className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
              paymentMethod === 'Stripe' ? 'border-blue-500 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${paymentMethod === 'Stripe' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                <CreditCard size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800">Stripe Payment</p>
                <p className="text-xs text-gray-500">Secure card processing</p>
              </div>
            </div>
            <input
              type="radio"
              name="paymentMethod"
              value="Stripe"
              checked={paymentMethod === 'Stripe'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-5 h-5 accent-blue-500"
            />
          </div>

          {/* Option 3: COD */}
          <div 
            onClick={() => setPaymentMethod('COD')}
            className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
              paymentMethod === 'COD' ? 'border-green-600 bg-green-50/50' : 'border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${paymentMethod === 'COD' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                <Truck size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800">Cash On Delivery</p>
                <p className="text-xs text-gray-500">Pay when you receive the product</p>
              </div>
            </div>
            <input
              type="radio"
              name="paymentMethod"
              value="COD"
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-5 h-5 accent-green-600"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-black text-white font-black py-4 rounded-xl shadow-lg hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
          >
            Continue to Summary
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentScreen;
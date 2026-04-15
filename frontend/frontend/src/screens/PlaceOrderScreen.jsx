import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useCreateOrderMutation } from '../redux/orderSlice';
import { clearCartItems } from '../redux/cartSlice';

const PlaceOrderScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      // 🚩 Backend payload mapping - Controller se match karne ke liye
      const res = await createOrder({
        orderItems: cart.cartItems.map((item) => ({
          name: item.name,
          qty: Number(item.qty),
          image: item.image,
          price: Number(item.price),
          product: item._id, // Backend ab isi 'product' field ko expect kar raha hai
        })),
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: Number(cart.itemsPrice),
        shippingPrice: Number(cart.shippingPrice),
        taxPrice: Number(cart.taxPrice),
        totalPrice: Number(cart.totalPrice),
      }).unwrap();
      
      // ✅ Order success hote hi cart clear aur redirect
      if (res && res._id) {
        dispatch(clearCartItems());
        navigate(`/order/${res._id}`);
      }
    } catch (err) {
      console.error('Submission Error:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <CheckoutSteps step1 step2 step3 step4 />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
        {/* Left Side: Order Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold mb-2 text-gray-800 border-l-4 border-orange-500 pl-2">Shipping</h2>
            <p className="text-gray-600">
              <strong className="text-black">Address: </strong>
              {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
              {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
            </p>
          </div>

          <div className="border-b pb-4">
            <h2 className="text-xl font-bold mb-2 text-gray-800 border-l-4 border-orange-500 pl-2">Payment Method</h2>
            <p className="text-gray-600">
              <strong className="text-black">Method: </strong>
              {cart.paymentMethod}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-orange-500 pl-2">Order Items</h2>
            {cart.cartItems.length === 0 ? (
              <Message>Your cart is empty</Message>
            ) : (
              <div className="space-y-4">
                {cart.cartItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-contain rounded border p-1" />
                      <Link to={`/product/${item._id}`} className="hover:text-blue-600 font-medium">
                        {item.name}
                      </Link>
                    </div>
                    <p className="text-sm font-semibold">
                      {item.qty} x ${item.price} = $
                      {(Number(item.qty) * Number(item.price)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Summary Card */}
        <div className="bg-white p-6 rounded-xl border h-fit shadow-lg sticky top-24">
          <h2 className="text-xl font-bold mb-4 border-b pb-2">Order Summary</h2>
          <div className="space-y-3 border-b pb-4">
            <div className="flex justify-between text-gray-600">
              <span>Items</span> <span>${Number(cart.itemsPrice).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span> <span>${Number(cart.shippingPrice).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span> <span>${Number(cart.taxPrice).toFixed(2)}</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-xl py-4">
            <span>Total</span> <span className="text-orange-600">${Number(cart.totalPrice).toFixed(2)}</span>
          </div>

          {/* Error Message Box */}
          {error && (
            <div className="mb-4">
              <Message variant='danger'>{error?.data?.message || 'Order Validation Failed'}</Message>
            </div>
          )}

          <button
            onClick={placeOrderHandler}
            disabled={cart.cartItems.length === 0 || isLoading}
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black font-bold py-3 rounded-lg shadow-sm active:scale-95 disabled:bg-gray-200 transition-all"
          >
            {isLoading ? <Loader /> : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
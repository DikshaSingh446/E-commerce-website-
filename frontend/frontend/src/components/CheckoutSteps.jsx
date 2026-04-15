import React from 'react';
import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    <nav className='flex justify-center items-center gap-4 mb-8 text-sm md:text-base'>
      <div className={step1 ? 'text-orange-600 font-bold border-b-2 border-orange-600' : 'text-gray-400'}>
        {step1 ? <Link to='/login'>Sign In</Link> : 'Sign In'}
      </div>
      <div className='text-gray-300'>➤</div>
      <div className={step2 ? 'text-orange-600 font-bold border-b-2 border-orange-600' : 'text-gray-400'}>
        {step2 ? <Link to='/shipping'>Shipping</Link> : 'Shipping'}
      </div>
      <div className='text-gray-300'>➤</div>
      <div className={step3 ? 'text-orange-600 font-bold border-b-2 border-orange-600' : 'text-gray-400'}>
        {step3 ? <Link to='/payment'>Payment</Link> : 'Payment'}
      </div>
      <div className='text-gray-300'>➤</div>
      <div className={step4 ? 'text-orange-600 font-bold border-b-2 border-orange-600' : 'text-gray-400'}>
        {step4 ? <Link to='/placeorder'>Place Order</Link> : 'Place Order'}
      </div>
    </nav>
  );
};

export default CheckoutSteps;
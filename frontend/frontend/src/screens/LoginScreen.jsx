import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../redux/userSlice';
import { setCredentials } from '../redux/authSlice';
import Loader from '../components/Loader';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux mutation hook
  const [login, { isLoading }] = useLoginMutation();

  // Check if user is already logged in
  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // 🚩 Backend ko request bhej rahe hain
      const res = await login({ email, password }).unwrap();
      // 🚩 Redux state aur LocalStorage mein user data save kar rahe hain
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
    } catch (err) {
      alert(err?.data?.message || err.error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50">
      <form onSubmit={submitHandler} className="border p-8 rounded-lg shadow-md bg-white w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Sign-In</h1>
        
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1">Email Address</label>
          <input 
            type="email" 
            placeholder="Enter email" 
            className="w-full border p-2 rounded focus:ring-1 focus:ring-orange-500 outline-none" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold mb-1">Password</label>
          <input 
            type="password" 
            placeholder="Enter password" 
            className="w-full border p-2 rounded focus:ring-1 focus:ring-orange-500 outline-none" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
        </div>

        <button 
          disabled={isLoading}
          type="submit" 
          className="w-full bg-[#f0c14b] border border-[#a88734] py-2 rounded shadow-sm font-semibold hover:bg-[#f4d078] active:scale-95 transition"
        >
          {isLoading ? <Loader /> : 'Sign In'}
        </button>

        <div className="mt-6 border-t pt-4 text-center">
          <p className="text-sm text-gray-600">
            New Customer?{' '}
            <Link to={redirect !== '/' ? `/register?redirect=${redirect}` : '/register'} className="text-blue-600 font-bold hover:underline">
              Create your ShopXpress account
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginScreen;
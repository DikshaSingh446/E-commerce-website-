import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useProfileMutation } from '../redux/userSlice'; // Check path: usersApiSlice
import { setCredentials } from '../redux/authSlice';
import { useGetMyOrdersQuery } from '../redux/orderSlice'; // 🚩 Orders fetch karne ke liye
import Loader from '../components/Loader';
import Message from '../components/Message';
import { User, Mail, Lock, ShoppingBag, CheckCircle, XCircle } from 'lucide-react';

const ProfileScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation();
  const { data: orders, isLoading, error } = useGetMyOrdersQuery();

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name);
      setEmail(userInfo.email);
    }
  }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
    } else {
      try {
        const res = await updateProfile({
          _id: userInfo._id,
          name,
          email,
          password,
        }).unwrap();
        dispatch(setCredentials({ ...res }));
        toast.success('Profile updated successfully');
        setPassword('');
        setConfirmPassword('');
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid md:grid-cols-4 gap-8">
        
        {/* --- User Profile Section --- */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <User size={24} className="text-orange-500" /> My Profile
            </h2>

            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-600 ml-1">Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-black outline-none transition"
                  />
                  <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-600 ml-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-black outline-none transition"
                  />
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-600 ml-1">New Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-black outline-none transition"
                  />
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-600 ml-1">Confirm Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-black outline-none transition"
                  />
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition shadow-lg active:scale-95"
              >
                {loadingUpdateProfile ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          </div>
        </div>

        {/* --- My Orders Section --- */}
        <div className="md:col-span-3">
          <div className="bg-white p-6 rounded-3xl border shadow-sm h-full">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <ShoppingBag size={24} className="text-blue-600" /> My Orders History
            </h2>

            {isLoading ? (
              <Loader />
            ) : error ? (
              <Message variant="danger">{error?.data?.message || error.error}</Message>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b bg-gray-50">
                    <tr>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider">Order ID</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider">Date</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider">Total</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider">Paid</th>
                      <th className="p-4 text-xs font-bold uppercase tracking-wider">Delivered</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50/50">
                        <td className="p-4 text-xs font-mono text-gray-500">{order._id}</td>
                        <td className="p-4 text-sm text-gray-600">{order.createdAt.substring(0, 10)}</td>
                        <td className="p-4 font-bold text-gray-900">${order.totalPrice.toFixed(2)}</td>
                        <td className="p-4">
                          {order.isPaid ? (
                            <div className="flex items-center gap-1 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full w-fit">
                              <CheckCircle size={14} /> {order.paidAt.substring(0, 10)}
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-50 px-2 py-1 rounded-full w-fit">
                              <XCircle size={14} /> Not Paid
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          {order.isDelivered ? (
                            <div className="flex items-center gap-1 text-blue-600 text-xs font-bold bg-blue-50 px-2 py-1 rounded-full w-fit">
                              <CheckCircle size={14} /> {order.deliveredAt.substring(0, 10)}
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded-full w-fit">
                              <XCircle size={14} /> Processing
                            </div>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button 
                            onClick={() => window.location.href=`/order/${order._id}`}
                            className="text-xs font-bold border-2 border-black px-4 py-1.5 rounded-xl hover:bg-black hover:text-white transition"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileScreen;
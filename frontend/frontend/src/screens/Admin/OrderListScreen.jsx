import React from 'react';
import { Link } from 'react-router-dom';
import { useGetOrdersQuery } from '../../redux/orderSlice'; // 🚩 Wahi hook jo humne abhi banaya
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { Eye, XCircle, CheckCircle } from 'lucide-react'; // Icons ke liye

const OrderListScreen = () => {
  // 🚩 Redux hook se data fetch kar rahe hain
  const { data: orders, isLoading, error } = useGetOrdersQuery();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-gray-900">Global Sales & Orders</h1>
        <div className="bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-sm font-bold">
          Total Orders: {orders ? orders.length : 0}
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
      ) : (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">User</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">Date</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">Total Amount</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">Payment Status</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">Delivery Status</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{order.user && order.user.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{order._id}</p>
                  </td>
                  <td className="p-4 text-gray-600 text-sm">
                    {order.createdAt.substring(0, 10)}
                  </td>
                  <td className="p-4 font-black text-gray-900">
                    ${order.totalPrice.toFixed(2)}
                  </td>
                  <td className="p-4">
                    {order.isPaid ? (
                      <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                        <CheckCircle size={16} /> {order.paidAt.substring(0, 10)}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-red-500 font-bold text-sm">
                        <XCircle size={16} /> Not Paid
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    {order.isDelivered ? (
                      <div className="flex items-center gap-1 text-blue-600 font-bold text-sm">
                        <CheckCircle size={16} /> {order.deliveredAt.substring(0, 10)}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
                        <XCircle size={16} /> Pending
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <Link to={`/order/${order._id}`}>
                      <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-800 transition active:scale-95 shadow-md">
                        <Eye size={14} /> Review Details
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderListScreen;
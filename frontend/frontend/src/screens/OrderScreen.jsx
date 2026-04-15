import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { 
  useGetOrderDetailsQuery, 
  usePayOrderMutation, 
  useDeliverOrderMutation,
  useReturnOrderMutation,    
  useApproveReturnMutation   
} from '../redux/orderSlice';
import Message from '../components/Message';
import Loader from '../components/Loader';

const OrderScreen = () => {
  const { id: orderId } = useParams();

  const { data: order, refetch, isLoading, error } = useGetOrderDetailsQuery(orderId);
  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();
  const [returnOrder, { isLoading: loadingReturn }] = useReturnOrderMutation();
  const [approveReturn, { isLoading: loadingApprove }] = useApproveReturnMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const successPaymentHandler = async () => {
    try {
      await payOrder({
        orderId,
        details: { id: 'TXN_' + Date.now(), status: 'COMPLETED', email_address: userInfo.email },
      });
      refetch();
      toast.success('Order status updated to PAID');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  // 🚩 COD handling added in deliverHandler
  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId);
      
      // ✅ Agar COD hai, toh deliver hote hi automatic paid mark kar do
      if (order.paymentMethod === 'COD') {
        await payOrder({
          orderId,
          details: { id: 'COD_CASH_' + Date.now(), status: 'COMPLETED', email_address: order.user.email },
        });
      }
      
      refetch();
      toast.success(order.paymentMethod === 'COD' ? 'Order Delivered & Cash Collected' : 'Order marked as DELIVERED');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const returnHandler = async () => {
    const reason = window.prompt("Please enter the reason for return:");
    if (!reason) return toast.error("Reason is required to return!");
    try {
      await returnOrder({ orderId, reason });
      refetch();
      toast.success('Return request submitted');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const approveReturnHandler = async () => {
    try {
      await approveReturn(orderId);
      refetch();
      toast.success('Return approved successfully');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return isLoading ? (
    <Loader />
  ) : error ? (
    <Message variant='danger'>{error?.data?.message || error.error}</Message>
  ) : (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-black mb-6 text-gray-800">Order <span className="text-blue-600">#{order._id}</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-700 uppercase">Shipping Details</h2>
            <p><strong>Customer:</strong> {order.user.name}</p>
            <p><strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}</p>
            <div className="mt-4">
              {order.isDelivered ? (
                <Message variant='success'>Delivered on {new Date(order.deliveredAt).toLocaleString()}</Message>
              ) : (
                <Message variant='danger'>Status: {order.paymentMethod === 'COD' ? 'Pending (COD)' : 'Out for Delivery'}</Message>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-700 uppercase">Payment & Return Status</h2>
            <p><strong>Method:</strong> <span className="font-bold text-blue-600">{order.paymentMethod}</span></p>
            <div className="mt-4 space-y-2">
              {order.isPaid ? (
                <Message variant='success'>Paid on {new Date(order.paidAt).toLocaleString()}</Message>
              ) : (
                <Message variant='danger'>Payment Pending</Message>
              )}

              {order.isReturnRequested && !order.isReturned && (
                <Message variant='info'>Return Requested: "{order.returnReason}"</Message>
              )}
              {order.isReturned && (
                <Message variant='success'>Product Returned on {new Date(order.returnedAt).toLocaleString()}</Message>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4 text-gray-700 uppercase">Ordered Items</h2>
            <div className="divide-y divide-gray-100">
              {order.orderItems.map((item, index) => (
                <div key={index} className="flex items-center py-4 justify-between">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border p-1" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold">{item.qty} x ₹{item.price} = ₹{(item.qty * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-fit sticky top-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-4">Order Summary</h2>
            <div className="space-y-4 text-gray-600">
              <div className="flex justify-between"><span>Items</span><span>₹{order.itemsPrice}</span></div>
              <div className="flex justify-between text-xl font-black text-gray-900 pt-4 border-t">
                <span>Total</span><span>₹{order.totalPrice}</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {/* ✅ Online Pay Button (Sirf non-COD ke liye) */}
              {!order.isPaid && order.paymentMethod !== 'COD' && (
                <button onClick={successPaymentHandler} disabled={loadingPay} className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-700 transition">
                  {loadingPay ? <Loader /> : 'Pay Now'}
                </button>
              )}

              {/* ✅ Deliver Button: Dikhega agar Paid ho YA fir COD order ho */}
              {userInfo?.isAdmin && !order.isDelivered && (order.isPaid || order.paymentMethod === 'COD') && (
                <button onClick={deliverHandler} disabled={loadingDeliver} className="w-full bg-black text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-gray-800 transition">
                  {loadingDeliver ? <Loader /> : order.paymentMethod === 'COD' ? 'Deliver & Collect Cash' : 'Mark As Delivered'}
                </button>
              )}

              {/* Return Logic */}
              {!userInfo?.isAdmin && order.isDelivered && !order.isReturnRequested && !order.isReturned && (
                <button onClick={returnHandler} className="w-full bg-red-500 text-white font-bold py-4 rounded-2xl">
                  {loadingReturn ? <Loader /> : 'Return Item'}
                </button>
              )}

              {userInfo?.isAdmin && order.isReturnRequested && !order.isReturned && (
                <button onClick={approveReturnHandler} className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl">
                  {loadingApprove ? <Loader /> : 'Approve Return'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderScreen;
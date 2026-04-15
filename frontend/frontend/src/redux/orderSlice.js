import { apiSlice } from './apiSlice';

export const orderApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Create Order
    createOrder: builder.mutation({
      query: (order) => ({
        url: '/api/orders',
        method: 'POST',
        body: { ...order },
      }),
    }),

    // Get Order Details
    getOrderDetails: builder.query({
      query: (id) => ({
        url: `/api/orders/${id}`,
      }),
      keepUnusedDataFor: 5,
    }),

    // Pay Order
    payOrder: builder.mutation({
      query: ({ orderId, details }) => ({
        url: `/api/orders/${orderId}/pay`,
        method: 'PUT',
        body: { ...details },
      }),
    }),

    // My Orders
    getMyOrders: builder.query({
      query: () => ({
        url: '/api/orders/mine',
      }),
      keepUnusedDataFor: 5,
    }),

    // Admin: Get All Orders
    getOrders: builder.query({
      query: () => ({
        url: '/api/orders',
      }),
      keepUnusedDataFor: 5,
    }),

    // Admin: Deliver Order
    deliverOrder: builder.mutation({
      query: (orderId) => ({
        url: `/api/orders/${orderId}/deliver`,
        method: 'PUT',
      }),
    }),

    // 🚩 NEW: User Return Request
    returnOrder: builder.mutation({
      query: ({ orderId, reason }) => ({
        url: `/api/orders/${orderId}/return-request`,
        method: 'PUT',
        body: { reason },
      }),
    }),

    // 🚩 NEW: Admin Approve Return
    approveReturn: builder.mutation({
      query: (orderId) => ({
        url: `/api/orders/${orderId}/return-approve`,
        method: 'PUT',
      }),
    }),

  }),
});

export const { 
  useCreateOrderMutation, 
  useGetOrderDetailsQuery, 
  usePayOrderMutation, 
  useGetMyOrdersQuery,
  useGetOrdersQuery,
  useDeliverOrderMutation,
  useReturnOrderMutation,   // 🚩 Naya Hook
  useApproveReturnMutation   // 🚩 Naya Hook
} = orderApiSlice;
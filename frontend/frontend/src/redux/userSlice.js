import { apiSlice } from './apiSlice';

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Login API Call
    login: builder.mutation({
      query: (data) => ({
        url: '/api/users/login',
        method: 'POST',
        body: data,
      }),
    }),

    // Register API Call
    register: builder.mutation({
      query: (data) => ({
        url: '/api/users',
        method: 'POST',
        body: data,
      }),
    }),

    // Logout API Call
    logout: builder.mutation({
      query: () => ({
        url: '/api/users/logout',
        method: 'POST',
      }),
    }),

    // ✅ FIXED: Iska naam 'profile' kar diya taaki hook 'useProfileMutation' bane
    profile: builder.mutation({
      query: (data) => ({
        url: '/api/users/profile',
        method: 'PUT',
        body: data,
      }),
    }),

    // --- 🚩 ADMIN ENDPOINTS ---

    getUsers: builder.query({
      query: () => ({
        url: '/api/users',
      }),
      providesTags: ['Users'],
      keepUnusedDataFor: 5,
    }),

    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `/api/users/${userId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),

    getUserDetails: builder.query({
      query: (id) => ({
        url: `/api/users/${id}`,
      }),
      keepUnusedDataFor: 5,
    }),

    updateUser: builder.mutation({
      query: (data) => ({
        url: `/api/users/${data.userId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

// ✅ SABHI EXPORTS SAHI NAAM KE SAATH
export const { 
  useLoginMutation, 
  useLogoutMutation, 
  useRegisterMutation,
  useProfileMutation,      // 👈 Ab ye aapke ProfileScreen.jsx se match karega
  useGetUsersQuery,
  useDeleteUserMutation,
  useGetUserDetailsQuery,
  useUpdateUserMutation,
} = userApiSlice;

export default userApiSlice;
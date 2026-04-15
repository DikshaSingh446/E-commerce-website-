import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from './apiSlice';
import cartSliceReducer from './cartSlice'; // Cart items handle karne ke liye
import authSliceReducer from './authSlice'; // User login status ke liye

const store = configureStore({
  reducer: {
    // 1. RTK Query API Slice (Products aur Users ki saari API calls yahan se handle hongi)
    [apiSlice.reducerPath]: apiSlice.reducer,

    // 2. Cart State (Shopping Cart ka data)
    cart: cartSliceReducer,

    // 3. Auth State (User Login/Logout ki details)
    auth: authSliceReducer,
  },
  
  // Middleware: Ye API calls (Caching, Invalidating) ke liye zaroori hai
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),

  // DevTools enable karein taaki hum Redux extension mein state dekh sakein
  devTools: true,
});

export default store;
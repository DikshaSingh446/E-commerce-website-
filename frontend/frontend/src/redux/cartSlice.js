import { createSlice } from '@reduxjs/toolkit';
import { updateCart } from '../utils/cartUtils';

// LocalStorage se data uthana (agar hai toh)
const initialState = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : { cartItems: [], shippingAddress: {}, paymentMethod: 'PayPal' };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      // 🚩 Ensure qty hamesha ek valid number ho (NaN se bachne ke liye)
      const itemWithQty = {
        ...item,
        qty: Number(item.qty) || 1, 
        price: Number(item.price) || 0
      };

      const existItem = state.cartItems.find((x) => x._id === itemWithQty._id);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? itemWithQty : x
        );
      } else {
        state.cartItems = [...state.cartItems, itemWithQty];
      }

      // updateCart prices aur localStorage handle karega
      return updateCart(state);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      return updateCart(state);
    },

    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      return updateCart(state);
    },

    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      return updateCart(state);
    },

    // 🚩 Order place hone ke baad cart khali karne ke liye action
    clearCartItems: (state) => {
      state.cartItems = [];
      return updateCart(state);
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  saveShippingAddress, 
  savePaymentMethod,
  clearCartItems 
} = cartSlice.actions;

export default cartSlice.reducer;
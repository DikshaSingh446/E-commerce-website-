import React from 'react';
import ReactDOM from 'react-dom/client';
import { 
  createBrowserRouter, 
  createRoutesFromElements, 
  Route, 
  RouterProvider 
} from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store.js';
import App from './App.jsx';

// Screens
import HomeScreen from './screens/HomeScreen.jsx';
import ProductScreen from './screens/ProductScreen.jsx';
import CartScreen from './screens/CartScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import ShippingScreen from './screens/ShippingScreen.jsx';
import PaymentScreen from './screens/PaymentScreen.jsx';
import PlaceOrderScreen from './screens/PlaceOrderScreen.jsx';
import OrderScreen from './screens/OrderScreen.jsx';
import RegisterScreen from './screens/RegisterScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx'; // 🚩 1. Profile Import Kiya

// Admin & Private Route Imports
import AdminRoute from './components/AdminRoute.jsx';
import PrivateRoute from './components/PrivateRoute.jsx'; // 🚩 2. PrivateRoute Import Kiya
import ProductListScreen from './screens/Admin/ProductListScreen.jsx';
import ProductEditScreen from './screens/Admin/ProductEditScreen.jsx';
import UserListScreen from './screens/Admin/UserListScreen.jsx'; 
import UserEditScreen from './screens/UserEditScreen.jsx'; 
import OrderListScreen from './screens/Admin/OrderListScreen.jsx'; // 🚩 3. OrderList Import Kiya

// Toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './index.css';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      {/* --- Public Routes --- */}
      <Route index={true} path='/' element={<HomeScreen />} />
      <Route path='/product/:id' element={<ProductScreen />} />
      <Route path='/cart' element={<CartScreen />} />
      <Route path='/login' element={<LoginScreen />} />
      <Route path='/register' element={<RegisterScreen />} />
      <Route path='/shipping' element={<ShippingScreen />} />
      <Route path='/payment' element={<PaymentScreen />} />
      <Route path='/placeorder' element={<PlaceOrderScreen />} />
      <Route path='/order/:id' element={<OrderScreen />} />

      {/* --- 🚩 Registered Users Only (Private) --- */}
      <Route path='' element={<PrivateRoute />}>
        <Route path='/profile' element={<ProfileScreen />} />
      </Route>

      {/* --- 🚩 Admin Only Routes --- */}
      <Route path='' element={<AdminRoute />}>
        <Route path='/admin/productlist' element={<ProductListScreen />} />
        <Route path='/admin/product/:id/edit' element={<ProductEditScreen />} /> 
        <Route path='/admin/userlist' element={<UserListScreen />} /> 
        <Route path='/admin/user/:id/edit' element={<UserEditScreen />} />
        <Route path='/admin/orderlist' element={<OrderListScreen />} /> {/* 🚩 Ye missing tha */}
      </Route>
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        pauseOnHover={false}
        theme="colored"
      />
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
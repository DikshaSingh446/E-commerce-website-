import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = () => {
  const { userInfo } = useSelector((state) => state.auth);

  // Agar userInfo hai (yani user login hai), toh 'Outlet' dikhao (yani andar wala component)
  // Warna usey '/login' page par bhej do 'replace' ke saath
  return userInfo ? <Outlet /> : <Navigate to='/login' replace />;
};

export default PrivateRoute;
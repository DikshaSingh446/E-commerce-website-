import React from 'react';
import { Outlet } from 'react-router-dom'; // 🚩 Ye zaroori hai
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen py-3">
        {/* 🚩 Outlet hi wo "space" hai jahan HomeScreen, ProductScreen, 
          Login ya Register dikhenge jab URL badlega.
        */}
        <Outlet /> 
      </main>
      <Footer />
    </>
  );
}

export default App;
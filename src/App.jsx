import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; 

// Standard Pages
import HomePage from './pages/homePage';
import ProductPage from './pages/productPage';
import AboutPage from './pages/aboutPage';
import ContactPage from './pages/contactPage';
import CartPage from './pages/cart';
import LoginPage from './pages/loginPage';
import RegisterPage from './pages/registerPage';
import CheckOut from './pages/checkOut';
import ForgotPassword from './pages/forgotPassword';
import ProductDetailsPage from './pages/productDetailsPage';
import CheckoutDetails from './pages/checkoutDetails';

// Admin Pages
import AdminPage from './pages/adminPage';
import AdminAddProductPage from './pages/admin/adminAddProductPage';
import AdminOrders from './pages/admin/adminOrders';
import AdminAllProducts from './pages/admin/adminAllProducts';
import AdminEditProductPage from './pages/admin/adminEditProductPage';

export default function App() {
  const isAdmin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user && user.role === "admin";
  };

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Toaster position="top-center" />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/checkout-details" element={<CheckoutDetails />} />

        {/* Protected Admin Routes */}
        <Route 
          path="/admin" 
          element={isAdmin() ? <AdminPage /> : <Navigate to="/login" replace />}
        >
          {/* DEFAULT VIEW: Navigate to All Products instead of Add Product */}
          <Route index element={<Navigate to="all-products" replace />} />
          
          <Route path="add-product" element={<AdminAddProductPage />} />
          <Route path="all-products" element={<AdminAllProducts />} />
          <Route path="edit-product/:id" element={<AdminEditProductPage />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
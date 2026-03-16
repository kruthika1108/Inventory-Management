import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Suppliers from './pages/Suppliers';
import StockIn from './pages/StockIn';
import StockOut from './pages/StockOut';
import Reports from './pages/Reports';
import LowStock from './pages/LowStock';
import Help from './pages/Help'; // NEW HELP PAGE

import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route element={<DashboardLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/products" element={<Products />} />

            <Route path="/suppliers" element={<Suppliers />} />

            <Route path="/stock-in" element={<StockIn />} />

            <Route path="/stock-out" element={<StockOut />} />

            <Route path="/reports" element={<Reports />} />

            <Route path="/low-stock" element={<LowStock />} />

            {/* NEW HELP ROUTE */}
            <Route path="/help" element={<Help />} />

          </Route>

        </Route>

        {/* Default Routes */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </>
  );
}

export default App;
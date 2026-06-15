import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import OrderListPage from './pages/OrderListPage';
import OrderDetailPage from './pages/OrderDetailPage';
import OrderTrackPage from './pages/OrderTrackPage';
import AddressPage from './pages/AddressPage';
import MembershipPage from './pages/MembershipPage';
import ReviewPage from './pages/ReviewPage';
import LoginPage from './pages/LoginPage';
import { useUserStore } from './store/userStore';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useUserStore((s) => s.isLoggedIn);
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="order" element={<OrderPage />} />
        <Route path="orders" element={<OrderListPage />} />
        <Route path="orders/:id" element={<OrderDetailPage />} />
        <Route path="orders/:id/track" element={<OrderTrackPage />} />
        <Route path="orders/:id/review" element={<ReviewPage />} />
        <Route path="addresses" element={<AddressPage />} />
        <Route path="membership" element={<MembershipPage />} />
      </Route>
    </Routes>
  );
}

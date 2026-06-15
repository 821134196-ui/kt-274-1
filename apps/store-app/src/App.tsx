import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SortingPage from './pages/SortingPage';
import GarmentTrackingPage from './pages/GarmentTrackingPage';
import DailyTasksPage from './pages/DailyTasksPage';
import ReconciliationPage from './pages/ReconciliationPage';
import { useStoreState } from './store/storeState';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useStoreState((s) => s.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="sorting" element={<SortingPage />} />
        <Route path="garments" element={<GarmentTrackingPage />} />
        <Route path="tasks" element={<DailyTasksPage />} />
        <Route path="reconciliation" element={<ReconciliationPage />} />
      </Route>
    </Routes>
  );
}

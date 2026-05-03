/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import AdminPanel from './pages/Admin';
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardOverview from './components/dashboard/DashboardOverview';
import Transactions from './components/dashboard/Transactions';
import SavingsGoals from './components/dashboard/SavingsGoals';
import Analytics from './components/dashboard/Analytics';
import Rewards from './components/dashboard/Rewards';
import Settings from './components/dashboard/Settings';
import { AuthProvider } from './lib/AuthContext';
import { ProtectedRoute, AdminRoute } from './lib/AuthRoutes';

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] animate-pulse">
    <h1 className="text-4xl font-bold text-gray-200 dark:text-gray-800">{title}</h1>
    <p className="text-gray-400 mt-2 italic">Coming soon to CashPilot...</p>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<DashboardOverview />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="goals" element={<SavingsGoals />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="rewards" element={<Rewards />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}



import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PanelLayout from "../components/layout/PanelLayout";
import Login from "../pages/auth/Login";

import OwnerDashboard from "../pages/roles/owner/Dashboard";
import ManagerDashboard from "../pages/roles/restaurant-manager/Dashboard";
import ServiceDashboard from "../pages/roles/service-staff/Dashboard";
import KitchenDashboard from "../pages/roles/kitchen-staff/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard Routes */}
        <Route element={<PanelLayout />}>
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/service/dashboard" element={<ServiceDashboard />} />
          <Route path="/kitchen/dashboard" element={<KitchenDashboard />} />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

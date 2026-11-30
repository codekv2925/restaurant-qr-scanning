

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PanelLayout from "../components/layout/PanelLayout";
import Login from "../pages/auth/Login";

import OwnerDashboard from "../pages/roles/owner/Dashboard";
import ManagerDashboard from "../pages/roles/restaurant-manager/Dashboard";
import ServiceDashboard from "../pages/roles/service-staff/Dashboard";
import KitchenDashboard from "../pages/roles/kitchen-staff/Dashboard";

import RestaurantList from "../pages/restaurants/RestaurantList";
import AddRestaurant from "../pages/restaurants/AddRestaurant";
import EditRestaurant from "../pages/restaurants/EditRestaurant";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Dashboard Routes */}
        <Route element={<PanelLayout />}>
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/service/dashboard" element={<ServiceDashboard />} />
          <Route path="/kitchen/dashboard" element={<KitchenDashboard />} />

          <Route path="/restaurants" element={<RestaurantList />} />
          <Route path="/restaurants/create" element={<AddRestaurant />}/>
          <Route path="/restaurants/:id/edit" element={<EditRestaurant />}/>
        </Route>

        {/* Not Found */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

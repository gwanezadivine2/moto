import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./protectedRoute";
import Landing from "../pages/landing";
import Login from "../pages/auth/login";
import Register from "../pages/auth/register";
import ForgotPassword from "../pages/auth/forgotpassword";
import Dashboard from "../pages/dashboard/dashboard";
import Users from "../pages/dashboard/users";
import Riders from "../pages/dashboard/riders";
import Companies from "../pages/dashboard/companies";
import Cooperatives from "../pages/dashboard/cooperatives";
import Reports from "../pages/dashboard/reports";
import Rides from "../pages/dashboard/rides";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/dashboard/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
      <Route path="/dashboard/riders" element={<ProtectedRoute><Riders /></ProtectedRoute>} />
      <Route path="/dashboard/companies" element={<ProtectedRoute><Companies /></ProtectedRoute>} />
      <Route path="/dashboard/cooperatives" element={<ProtectedRoute><Cooperatives /></ProtectedRoute>} />
      <Route path="/dashboard/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/dashboard/rides" element={<ProtectedRoute><Rides /></ProtectedRoute>} />
    </Routes>
  );
}

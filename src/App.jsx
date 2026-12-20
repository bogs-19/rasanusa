import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/customer/HomePage";
import RestaurantDetailPage from "./pages/customer/RestaurantDetailPage";

import DashboardPage from "./pages/merchant/DashboardPage";
import MenuManagementPage from "./pages/merchant/MenuManagementPage";
import ProfileSettingsPage from "./pages/merchant/ProfileSettingsPage";
import LoginPage from "./pages/merchant/LoginPage";

import ProtectedRoute from "./components/layout/ProtectedRoute";

import "./styles/home.css";
import "./styles/detail.css";
import "./styles/dashboard.css";
import "./styles/profile.css";
import "./styles/login.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* HALAMAN PELANGGAN */}
                <Route path="/" element={<HomePage />} />

                <Route
                    path="/restoran/:slug"
                    element={<RestaurantDetailPage />}
                />

                {/* LOGIN MERCHANT */}
                <Route path="/login" element={<LoginPage />} />

                {/* HALAMAN MERCHANT YANG DILINDUNGI */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/dashboard/menu"
                    element={
                        <ProtectedRoute>
                            <MenuManagementPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/dashboard/profil"
                    element={
                        <ProtectedRoute>
                            <ProfileSettingsPage />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

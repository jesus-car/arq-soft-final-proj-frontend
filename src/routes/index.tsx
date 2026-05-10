import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import CatalogPage from "../pages/cliente/CatalogPage";
import OrdersPage from "../pages/cliente/OrdersPage";
import PosPage from "../pages/vendedor/PosPage";
import StatsPage from "../pages/vendedor/StatsPage";
import ProductsPage from "../pages/admin/ProductsPage";
import CouponsPage from "../pages/admin/CouponsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "catalogo",
        element: (
          <ProtectedRoute allowedRoles={["cliente"]}>
            <CatalogPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "mis-pedidos",
        element: (
          <ProtectedRoute allowedRoles={["cliente"]}>
            <OrdersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "pos",
        element: (
          <ProtectedRoute allowedRoles={["vendedor", "admin"]}>
            <PosPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "estadisticas",
        element: (
          <ProtectedRoute allowedRoles={["vendedor", "admin"]}>
            <StatsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/productos",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <ProductsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/cupones",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <CouponsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/catalogo" replace />,
      },
    ],
  },
]);

import { BrowserRouter, Routes, Route } from "react-router";
import { lazy } from "react";
import { CartProvider } from "./context/CartProvider.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import BecomeVendorPage from "./pages/BecomeVendorPage.jsx";
const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const AdminPage = lazy(() => import("./pages/AdminPage.jsx"));
const SeedPage = lazy(() => import("./pages/SeedPage.jsx"));
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />

              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="become-vendor" element={<BecomeVendorPage />} />
              </Route>

              <Route path="favourites" element={<FavouritesPage />} />

              <Route element={<RoleRoute roles={["vendor"]} />}>
                <Route element={<RoleRoute roles={["vendor"]} />}>
                  <Route path="dashboard" element={<DashboardPage />} />
                </Route>
              </Route>

              <Route element={<RoleRoute roles={["admin"]} />}>
                <Route path="admin" element={<AdminPage />} />
              </Route>

              {import.meta.env.DEV && (
                <Route element={<RoleRoute roles={["admin"]} />}>
                  <Route path="seed" element={<SeedPage />} />
                </Route>
              )}

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

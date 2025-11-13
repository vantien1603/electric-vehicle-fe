import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
// import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/no-auth/login";
import Register from "../pages/no-auth/register";
import ForgotPassword from "../pages/no-auth/forgot";
import Verify from "../pages/no-auth/verify";
// import Dashboard from "../pages/Dashboard/Dashboard";
import Home from "../pages/home";
import ProductDetail from "../pages/product-details";
import Checkout from "../pages/checkout";
import PostNews from "../pages/post-news";
import UserProfile from "../pages/user-profile";
import ProtectedRoute from "./protectedRoute";
import WalletPage from "../pages/wallet";
import Wishlist from "../pages/favorite";
import ApprovalPage from "../pages/manager/ApprovalPage";
import Transaction from "../pages/transaction-management";
import OrderPage from "../pages/orderPage";
import Chat from "../pages/chat";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/verify", element: <Verify /> },
    ],
    // element: <Home />
  },
  {
    path: "/me",
    element: (
      <ProtectedRoute>
        <UserProfile />
      </ProtectedRoute>
    )
  },
  {
    path: "/post",
    element: (
      <ProtectedRoute>
        <PostNews />
      </ProtectedRoute>
    )
  },
  {
    path: "/product/:id",
    element: (
      <ProductDetail />
    )
  },
  {
    path: "/checkout",
    element: (
      <ProtectedRoute>
        <Checkout />
      </ProtectedRoute>
    )
  },
  {
    path: "/wallet",
    element: (
      <ProtectedRoute>
        <WalletPage />
      </ProtectedRoute>
    )
  },
  {
    path: "/wishlist",
    element: (
      <ProtectedRoute>
        <Wishlist />
      </ProtectedRoute>
    )
  },
  {
    path: "/moderation",
    element: (
      <ProtectedRoute>
        <ApprovalPage />
      </ProtectedRoute>
    )
  },
  {
    path: "/histories",
    element: (
      <ProtectedRoute>
        <Transaction />
      </ProtectedRoute>
    )
  },
  {
    path: "/orders",
    element: (
      <ProtectedRoute>
        <OrderPage />
      </ProtectedRoute>
    )
  },
  {
    path: "/chat",
    element: (
      <ProtectedRoute>
        <Chat />
      </ProtectedRoute>
    )
  }
]);

export default router;

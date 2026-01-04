import React, { Fragment } from "react";
import { Route, Routes } from "react-router-dom";
import {
  BlogLayout,
  CreateBlogPage,
  ForgotPassword,
  HomePage,
  Login,
  Register,
  ResetPassword,
  UpdateBlogPage,
  ViewBlogPage,
} from "./pages";
import RootLayout from "@/components/layout";
import { Toaster } from "@/components/ui/sonner";
import RootDashboardLayout from "./pages/dashboard";
import PrivateRoute from "@/components/PrivateRoute";

const App = () => {
  return (
    <Fragment>
      <Toaster />
      <Routes>
        {/* Auth Routes */}
        <Route
          path="/auth/login"
          element={
            <RootLayout>
              <Login />
            </RootLayout>
          }
        />
        <Route
          path="/auth/register"
          element={
            <RootLayout>
              <Register />
            </RootLayout>
          }
        />
        <Route
          path="/auth/forgot-password"
          element={
            <RootLayout>
              <ForgotPassword />
            </RootLayout>
          }
        />

        <Route
          path="/auth/reset-password"
          element={
            <RootLayout>
              <ResetPassword />
            </RootLayout>
          }
        />

        {/* Home Routes */}
        <Route
          path="/"
          element={
            <RootLayout>
              <HomePage />
            </RootLayout>
          }
        />

        {/* Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <RootDashboardLayout>
                <div>Dashboard Page</div>
              </RootDashboardLayout>
            </PrivateRoute>
          }
        />

        {/* Blog Routes */}
        <Route
          path="/blogs"
          element={
            <RootLayout>
              <BlogLayout />
            </RootLayout>
          }
        />
        <Route
          path="/dashboard/blogs"
          element={
            <PrivateRoute>
              <RootDashboardLayout>
                <BlogLayout />
              </RootDashboardLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/blogs/:slug"
          element={
            <PrivateRoute>
              <RootDashboardLayout>
                <ViewBlogPage />
              </RootDashboardLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/blogs/create"
          element={
            <PrivateRoute>
              <RootDashboardLayout>
                <CreateBlogPage />
              </RootDashboardLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/blogs/update/:id"
          element={
            <PrivateRoute>
              <RootDashboardLayout>
                <UpdateBlogPage />
              </RootDashboardLayout>
            </PrivateRoute>
          }
        />
      </Routes>
    </Fragment>
  );
};

export default App;

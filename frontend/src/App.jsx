import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/user/Dashboard";
import Profile from "./pages/user/Profile";
import ApplyJob from "./pages/user/ApplyJob"; // ✅ Apply form page

import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import PostJob from "./pages/recruiter/PostJob";
import ApplicantsList from "./pages/recruiter/ApplicantsList";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageJobs from "./pages/admin/ManageJobs";
import Analytics from "./pages/admin/Analytics";

import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* 🔹 Navbar visible on all pages */}
      <Navbar />

      {/* 🔔 Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { background: "#333", color: "#fff" },
        }}
      />

      {/* 🔹 Main Routing Area */}
      <main className="flex-grow p-4 sm:p-6">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 🟢 User Routes */}
          <Route element={<ProtectedRoute role="user" />}>
            <Route path="/user/dashboard" element={<Dashboard />} />
            <Route path="/user/profile" element={<Profile />} />

            {/* ✅ Apply Job Page (Candidate can fill form here) */}
            <Route path="/user/apply/:jobId" element={<ApplyJob />} />
          </Route>

          {/* 🟣 Recruiter Routes */}
          <Route element={<ProtectedRoute role="recruiter" />}>
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/recruiter/post-job" element={<PostJob />} />
            <Route path="/recruiter/applicants" element={<ApplicantsList />} />
          </Route>

          {/* 🔴 Admin Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/jobs" element={<ManageJobs />} />
            <Route path="/admin/analytics" element={<Analytics />} />
          </Route>

          {/* ⚠️ 404 Route */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center h-full text-center mt-20">
                <h1 className="text-3xl font-bold text-gray-700 mb-4">
                  404 - Page Not Found
                </h1>
                <p className="text-gray-500 mb-6">
                  The page you’re looking for doesn’t exist or has been moved.
                </p>
                <a
                  href="/login"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Go to Home
                </a>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

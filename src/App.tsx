import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import ModulesList from "./pages/ModulesList";
import LessonDetail from "./pages/LessonDetail";
import { AuthProvider, useAuth } from "./stores/auth";
  import { ToastContainer } from 'react-toastify';


function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
            <ToastContainer position="top-center"/>

      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Navigate to="/modules" replace />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/modules"
            element={
              <PrivateRoute>
                <ModulesList />
              </PrivateRoute>
            }
          />
          <Route
            path="/modules/:id"
            element={
              <PrivateRoute>
                <LessonDetail />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </AuthProvider>
  );
}

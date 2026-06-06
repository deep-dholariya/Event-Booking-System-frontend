import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Events from "../pages/Events";
import Admin from "../pages/Admin";

function AppRoutes() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/events"
        element={
          token ? (
            <Events />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/admin"
        element={
          token && role === "admin" ? (
            <Admin />
          ) : (
            <Navigate to="/events" />
          )
        }
      />
    </Routes>
  );
}

export default AppRoutes;
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { fetchRoleDashboard } from "../api/authApi";

export default function DashboardPage() {
  const auth = JSON.parse(localStorage.getItem("auth") || "null");
  const [message, setMessage] = useState("Loading dashboard...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      if (!auth?.token || !auth?.role) {
        return;
      }

      try {
        const response = await fetchRoleDashboard(auth.role, auth.token);
        setMessage(response.message);
      } catch (loadError) {
        setError(loadError.message || "Dashboard request failed");
      }
    }

    loadDashboard();
  }, [auth?.role, auth?.token]);

  if (!auth?.token) {
    return <Navigate to="/login/user" replace />;
  }

  function handleLogout() {
    localStorage.removeItem("auth");
    window.location.href = "/";
  }

  return (
    <div className="layout-wrap">
      <section className="dashboard-card">
        <h1>{auth.role} Dashboard</h1>
        <p className="welcome">Welcome, {auth.fullName}</p>
        <p>{error || message}</p>

        <div className="hero-actions">
          <Link className="btn ghost" to="/">Back Home</Link>
          <button className="btn primary" onClick={handleLogout}>Logout</button>
        </div>
      </section>
    </div>
  );
}

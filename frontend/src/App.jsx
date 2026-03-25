import { Link, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";

function HomePage() {
  return (
    <div className="layout-wrap">
      <section className="hero-grid">
        <div className="hero-card">
          <p className="badge">Step 1 - Introduction</p>
          <h1>Online Complaint and Grievance Portal</h1>
          <p>
            A transparent platform for institutions where users can file complaints,
            track status, and escalate unresolved issues while admins and staff manage
            the resolution lifecycle.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/signup">Create Account</Link>
            <Link className="btn ghost" to="/login/user">Login</Link>
          </div>
        </div>

        <div className="hero-card alt">
          <h2>Role Based Access</h2>
          <div className="role-links">
            <Link to="/login/user" className="role-tile">User Login</Link>
            <Link to="/login/admin" className="role-tile">Admin Login</Link>
            <Link to="/login/staff" className="role-tile">Staff Login</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login/:role" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

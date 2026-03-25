import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { loginUser } from "../api/authApi";

const allowedRoles = ["user", "admin", "staff"];

export default function LoginPage() {
  const { role = "user" } = useParams();
  const navigate = useNavigate();
  const roleLower = role.toLowerCase();

  const roleUpper = useMemo(() => {
    if (!allowedRoles.includes(roleLower)) {
      return "USER";
    }
    return roleLower.toUpperCase();
  }, [roleLower]);

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginUser(credentials);
      if (response.role !== roleUpper) {
        throw new Error(`This account is ${response.role}. Please use ${response.role.toLowerCase()} login.`);
      }

      localStorage.setItem("auth", JSON.stringify(response));
      navigate("/dashboard");
    } catch (submitError) {
      setError(submitError.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1>{roleUpper.charAt(0) + roleUpper.slice(1).toLowerCase()} Login</h1>
        <p>Access your grievance portal role dashboard.</p>

        <div className="role-switcher">
          <Link to="/login/user">User</Link>
          <Link to="/login/admin">Admin</Link>
          <Link to="/login/staff">Staff</Link>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              value={credentials.email}
              onChange={updateField}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              required
              value={credentials.password}
              onChange={updateField}
            />
          </label>

          {error ? <p className="error">{error}</p> : null}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : `Login as ${roleUpper}`}
          </button>
        </form>

        <p className="auth-link-row">
          Need an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

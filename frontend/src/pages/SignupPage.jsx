import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";

export default function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "USER"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await registerUser(formData);
      localStorage.setItem("auth", JSON.stringify(response));
      navigate("/dashboard");
    } catch (submitError) {
      setError(submitError.message || "Could not create account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1>Create Portal Account</h1>
        <p>Use signup for User/Admin/Staff starter access in this prototype.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={updateField}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={updateField}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={formData.password}
              onChange={updateField}
            />
          </label>

          <label>
            Account Role
            <select name="role" value={formData.role} onChange={updateField}>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
              <option value="STAFF">Staff</option>
            </select>
          </label>

          {error ? <p className="error">{error}</p> : null}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="auth-link-row">
          Already registered? <Link to="/login/user">Login</Link>
        </p>
      </div>
    </div>
  );
}

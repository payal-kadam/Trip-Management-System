import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Car, User, Lock, LogIn } from "lucide-react";
import api from "../api";

function Login({ setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/login", formData);
      localStorage.setItem("token", res.data.token);
        if (setUser) setUser(res.data.user);
        navigate("/");

      if (setUser) setUser(res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid username or password");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <Car size={28} />
          </div>
          <h2>Welcome Back</h2>
          <p>Sign in to manage your trips and schedule</p>
        </div>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit} className="form-group">
          <div className="input-icon-wrapper">
            <User size={18} className="input-icon" />
            <input
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-wrapper">
            <Lock size={18} className="input-icon" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-auth">
            <LogIn size={18} /> Sign In
          </button>
        </form>

        <p className="form-footer">
          Don't have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

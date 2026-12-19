import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Car, User, Mail, Lock, UserPlus } from "lucide-react";
import api from "../api";

function Signup({ setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/signup", formData);
      if (setUser) setUser(res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed. Try another username.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <Car size={28} />
          </div>
          <h2>Create Account</h2>
          <p>Start organizing your passenger trips effortlessly</p>
        </div>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit} className="form-group">
          <div className="input-icon-wrapper">
            <User size={18} className="input-icon" />
            <input
              name="username"
              placeholder="Choose a Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-wrapper">
            <Mail size={18} className="input-icon" />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-wrapper">
            <Lock size={18} className="input-icon" />
            <input
              name="password"
              type="password"
              placeholder="Create a Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-auth">
            <UserPlus size={18} /> Sign Up
          </button>
        </form>

        <p className="form-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

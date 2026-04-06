import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../App";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("survivor");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate authentication (in production, this would call an API)
    setTimeout(() => {
      if (email && password) {
        const userData = {
          email,
          role,
          name: getDemoName(role)
        };
        login(userData);
        
        // Navigate based on role
        switch(role) {
          case "admin":
            navigate("/admin");
            break;
          case "survivor":
            navigate("/survivor");
            break;
          case "counsellor":
            navigate("/counsellor");
            break;
          case "legal":
            navigate("/legal");
            break;
          default:
            navigate("/");
        }
      } else {
        setError("Please enter email and password");
      }
      setLoading(false);
    }, 1000);
  };

  const getDemoName = (role) => {
    const names = {
      admin: "Administrator",
      survivor: "Survivor User",
      counsellor: "Counsellor Jane",
      legal: "Legal Advisor John"
    };
    return names[role];
  };

  const handleDemoLogin = (demoRole) => {
    const demoCredentials = {
      admin: { email: "admin@safehaven.org", password: "admin123" },
      survivor: { email: "survivor@safehaven.org", password: "survivor123" },
      counsellor: { email: "counsellor@safehaven.org", password: "counsellor123" },
      legal: { email: "legal@safehaven.org", password: "legal123" }
    };
    
    setEmail(demoCredentials[demoRole].email);
    setPassword(demoCredentials[demoRole].password);
    setRole(demoRole);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo-container">
            <span className="logo-icon">🛡️</span>
          </div>
          <h1>SafeHaven Support</h1>
          <p className="login-subtitle">Gender-Responsive Domestic Violence Support System</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Select Your Role</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-btn ${role === 'survivor' ? 'active' : ''}`}
                onClick={() => setRole('survivor')}
              >
                <span className="role-icon">👤</span>
                <span>Victim/Survivor</span>
              </button>
              <button
                type="button"
                className={`role-btn ${role === 'counsellor' ? 'active' : ''}`}
                onClick={() => setRole('counsellor')}
              >
                <span className="role-icon">🩺</span>
                <span>Counsellor</span>
              </button>
              <button
                type="button"
                className={`role-btn ${role === 'legal' ? 'active' : ''}`}
                onClick={() => setRole('legal')}
              >
                <span className="role-icon">⚖️</span>
                <span>Legal Advisor</span>
              </button>
              <button
                type="button"
                className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                onClick={() => setRole('admin')}
              >
                <span className="role-icon">🔐</span>
                <span>Admin</span>
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-title">Quick Demo Access</p>
          <div className="demo-buttons">
            <button onClick={() => handleDemoLogin('survivor')} className="demo-btn survivor">
              Demo Survivor
            </button>
            <button onClick={() => handleDemoLogin('counsellor')} className="demo-btn counsellor">
              Demo Counsellor
            </button>
            <button onClick={() => handleDemoLogin('legal')} className="demo-btn legal">
              Demo Legal
            </button>
            <button onClick={() => handleDemoLogin('admin')} className="demo-btn admin">
              Demo Admin
            </button>
          </div>
        </div>

        <div className="emergency-banner">
          <p>🚨 <strong>Emergency?</strong> Call 112 or your local emergency number</p>
        </div>

        <div className="login-footer">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

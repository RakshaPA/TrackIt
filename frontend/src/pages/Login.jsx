// frontend/src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { authAPI } from "../services/api";
import "../components/Login.css";

export default function Login() {
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [showPw, setShowPw]       = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [noAccount, setNoAccount] = useState(false);
  const [focused, setFocused]     = useState("");
  const navigate   = useNavigate();
  const location   = useLocation();
  const registered = location.state?.registered;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(""); setNoAccount(false);
    try {
      const data = await authAPI.login({ email: email.trim().toLowerCase(), password });
      localStorage.setItem("access",  data.access);
      localStorage.setItem("refresh", data.refresh);
      localStorage.setItem("role",    data.role  || "");
      localStorage.setItem("name",    data.name  || "");
      localStorage.setItem("email",   data.email || "");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.message || "";
      if (msg.includes("No account found")) {
        setNoAccount(true);
        setError("No account found with this email.");
      } else {
        setError(msg || "Login failed. Please try again.");
      }
      setLoading(false);
    }
  };

  return (
    <div className="auth-root">
      <div className="mesh-bg">
        <div className="mesh-orb orb-1"/><div className="mesh-orb orb-2"/>
        <div className="mesh-orb orb-3"/><div className="grid-lines"/>
      </div>
      <div className="auth-panel">
        {/* LEFT */}
        <div className="auth-left">
          <div className="left-content">
            <div className="brand-mark">
              <div className="brand-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M8 14 Q14 6 20 14 Q14 22 8 14Z" fill="white" fillOpacity=".95"/>
                  <circle cx="14" cy="14" r="3" fill="white"/>
                </svg>
              </div>
              <span className="brand-name">TrackIt</span>
            </div>
            <div className="left-tagline">
              <h2>Track bugs.<br/>Ship faster.</h2>
              <p>Your team's bug workflow, from report to resolution — all in one place.</p>
            </div>
            <div className="left-features">
              <div className="feature-item"><span className="feature-dot"/>
                <span>Role-based dashboards for Testers, Developers &amp; Managers</span></div>
              <div className="feature-item"><span className="feature-dot"/>
                <span>Full bug lifecycle: Open → Assigned → Resolved → Closed</span></div>
              <div className="feature-item"><span className="feature-dot"/>
                <span>Real-time status tracking and team collaboration</span></div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="auth-right">
          <div className="form-container">
            <div className="form-header">
              <h1>Welcome back</h1>
              <p>Sign in to continue to your workspace</p>
            </div>

            {registered && (
              <div className="success-banner">
                <svg viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Account created! Please sign in.
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              {/* Email */}
              <div className={`field ${focused==="email" ? "field--focused" : ""}`}>
                <label>Email</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <rect x="2" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type="email" placeholder="Enter your email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setNoAccount(false); setError(""); }}
                    onFocus={() => setFocused("email")} onBlur={() => setFocused("")} required/>
                </div>
              </div>

              {/* Password */}
              <div className={`field ${focused==="password" ? "field--focused" : ""}`}>
                <label>Password</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M7 9V7a3 3 0 116 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type={showPw ? "text" : "password"} placeholder="Enter your password"
                    value={password} onChange={e => setPassword(e.target.value)}
                    onFocus={() => setFocused("password")} onBlur={() => setFocused("")} required/>
                  <button type="button" className="eye-btn"
                    onClick={() => setShowPw(v => !v)} tabIndex={-1}>
                    {showPw
                      ? <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M4 4l12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      : <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/></svg>
                    }
                  </button>
                </div>
              </div>

              {/* Error — with register link if no account found */}
              {error && (
                <div className="error-msg">
                  <svg viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M8 5v3.5M8 10.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>
                    {error}{noAccount && <>&nbsp;
                      <Link to="/register" style={{color:"#34d399",fontWeight:600,textDecoration:"none"}}>
                        Create an account →
                      </Link>
                    </>}
                  </span>
                </div>
              )}

              <button type="submit"
                className={`submit-btn ${loading ? "submit-btn--loading" : ""}`}
                disabled={loading}>
                {loading
                  ? <span className="btn-spinner"/>
                  : <>Sign in <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                }
              </button>
            </form>

            <p className="switch-auth">
              Don't have an account? <Link to="/register">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

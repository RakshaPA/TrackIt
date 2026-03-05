// frontend/src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";
import "../components/Login.css";

const ROLES = [
  { value:"tester",    label:"Tester",    desc:"Report & verify bugs" },
  { value:"developer", label:"Developer", desc:"Fix assigned bugs" },
  { value:"manager",   label:"Manager",   desc:"Assign & monitor bugs" },
];

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"", role:"" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (!form.role) { setError("Please select a role"); return; }
    setLoading(true); setError("");
    try {
      await authAPI.register({ name: form.name, email: form.email, password: form.password, role: form.role });
      navigate("/login", { state:{ registered:true } });
    } catch (err) {
      setError(err.message);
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
              <h2>Join your<br/>team today.</h2>
              <p>Create your account and start collaborating on bug tracking instantly.</p>
            </div>
            <div className="left-features">
              <div className="feature-item"><span className="feature-dot"/>
                <span>Choose your role — Tester, Developer, or Manager</span></div>
              <div className="feature-item"><span className="feature-dot"/>
                <span>Track every bug from Open → Assigned → Resolved → Closed</span></div>
              <div className="feature-item"><span className="feature-dot"/>
                <span>Start reporting or fixing bugs immediately after signup</span></div>
            </div>
          </div>
        </div>
        {/* RIGHT */}
        <div className="auth-right">
          <div className="form-container">
            <div className="form-header">
              <h1>Create account</h1>
              <p>Fill in your details to get started</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
              {/* Name */}
              <div className={`field ${focused==="name"?"field--focused":""}`}>
                <label>Full Name</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M4 17c0-3 2.686-5.5 6-5.5S16 14 16 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type="text" placeholder="Enter your full name"
                    value={form.name} onChange={e=>set("name",e.target.value)}
                    onFocus={()=>setFocused("name")} onBlur={()=>setFocused("")} required/>
                </div>
              </div>
              {/* Email */}
              <div className={`field ${focused==="email"?"field--focused":""}`}>
                <label>Email</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <rect x="2" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type="email" placeholder="Enter your email"
                    value={form.email} onChange={e=>set("email",e.target.value)}
                    onFocus={()=>setFocused("email")} onBlur={()=>setFocused("")} required/>
                </div>
              </div>
              {/* Password */}
              <div className={`field ${focused==="password"?"field--focused":""}`}>
                <label>Password</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M7 9V7a3 3 0 116 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type={showPw?"text":"password"} placeholder="Create a password"
                    value={form.password} onChange={e=>set("password",e.target.value)}
                    onFocus={()=>setFocused("password")} onBlur={()=>setFocused("")} required/>
                  <button type="button" className="eye-btn" onClick={()=>setShowPw(v=>!v)} tabIndex={-1}>
                    {showPw
                      ? <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M4 4l12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      : <svg viewBox="0 0 20 20" fill="none"><path d="M3 10s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4"/></svg>
                    }
                  </button>
                </div>
              </div>
              {/* Confirm */}
              <div className={`field ${focused==="confirm"?"field--focused":""}`}>
                <label>Confirm Password</label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <svg viewBox="0 0 20 20" fill="none">
                      <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M7 9V7a3 3 0 116 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <input type="password" placeholder="Confirm your password"
                    value={form.confirm} onChange={e=>set("confirm",e.target.value)}
                    onFocus={()=>setFocused("confirm")} onBlur={()=>setFocused("")} required/>
                </div>
              </div>
              {/* Role */}
              <div className="field">
                <label>Select Your Role</label>
                <div className="role-grid">
                  {ROLES.map(r=>(
                    <button type="button" key={r.value}
                      className={`role-card ${form.role===r.value?"role-card--active":""}`}
                      onClick={()=>set("role",r.value)}>
                      <span className="role-name">{r.label}</span>
                      <span className="role-desc">{r.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
              {error && (
                <div className="error-msg">
                  <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/><path d="M8 5v3.5M8 10.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  {error}
                </div>
              )}
              <button type="submit" className={`submit-btn ${loading?"submit-btn--loading":""}`} disabled={loading}>
                {loading ? <span className="btn-spinner"/> : <>Create account <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></>}
              </button>
            </form>
            <p className="switch-auth">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

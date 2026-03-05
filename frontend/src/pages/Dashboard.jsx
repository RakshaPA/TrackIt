// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bugAPI, userAPI, getCurrentUser, logout } from "../services/api";
import "../components/Login.css";

// ── Status badge ──────────────────────────────
function StatusBadge({ status }) {
  const map = {
    open:"badge-open", assigned:"badge-assigned",
    in_progress:"badge-progress", resolved:"badge-resolved",
    closed:"badge-closed", reopened:"badge-reopened",
  };
  const labels = {
    open:"Open", assigned:"Assigned", in_progress:"In Progress",
    resolved:"Resolved", closed:"Closed", reopened:"Reopened",
  };
  return <span className={`badge ${map[status]||"badge-open"}`}>{labels[status]||status}</span>;
}

// ── Priority label ────────────────────────────
function Priority({ p }) {
  const cls = {high:"priority-high",medium:"priority-medium",low:"priority-low"};
  return <span className={cls[p]||""}>{p?.charAt(0).toUpperCase()+p?.slice(1)}</span>;
}

// ── Sidebar ───────────────────────────────────
function Sidebar({ role, active, setActive }) {
  const user = getCurrentUser();
  const testerLinks   = [{ id:"dashboard",label:"Dashboard",icon:"grid"},{id:"my-bugs",label:"My Reports",icon:"bug"},{id:"create-bug",label:"Report Bug",icon:"plus"}];
  const devLinks      = [{ id:"dashboard",label:"Dashboard",icon:"grid"},{id:"my-bugs",label:"My Bugs",icon:"bug"}];
  const managerLinks  = [{ id:"dashboard",label:"Dashboard",icon:"grid"},{id:"all-bugs",label:"All Bugs",icon:"list"},{id:"assign",label:"Assign Bugs",icon:"users"}];

  const links = role==="tester" ? testerLinks : role==="developer" ? devLinks : managerLinks;

  const icons = {
    grid: <svg viewBox="0 0 20 20" fill="none"><rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/></svg>,
    bug:  <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="11" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M10 6V4M7 7l-2-2M13 7l2-2M5 11H2M18 11h-3M5 14l-2 2M15 14l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    plus: <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M10 6v8M6 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    list: <svg viewBox="0 0 20 20" fill="none"><path d="M4 6h12M4 10h12M4 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    users:<svg viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M2 17c0-3 2.239-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M13 5a3 3 0 010 6M18 17c0-3-2-5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
            <path d="M8 14 Q14 6 20 14 Q14 22 8 14Z" fill="white" fillOpacity=".95"/>
            <circle cx="14" cy="14" r="3" fill="white"/>
          </svg>
        </div>
        <span className="brand-name">TrackIt</span>
      </div>

      <div className="sidebar-section">Menu</div>
      <nav className="sidebar-nav">
        {links.map(l=>(
          <button key={l.id} className={`nav-item ${active===l.id?"active":""}`}
            onClick={()=>setActive(l.id)}>
            {icons[l.icon]} {l.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{padding:"8px 12px 12px"}}>
          <div style={{fontSize:"11px",color:"#3a4a6a",marginBottom:"6px",textTransform:"uppercase",letterSpacing:".05em"}}>Signed in as</div>
          <div style={{fontSize:"13px",color:"#8896b3",fontWeight:500}}>{user?.name || user?.username}</div>
          <div style={{fontSize:"11px",color:"#3a4a6a",textTransform:"capitalize",marginTop:"2px"}}>{user?.role}</div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <svg viewBox="0 0 20 20" fill="none"><path d="M13 15l4-5-4-5M17 10H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 3H5a2 2 0 00-2 2v10a2 2 0 002 2h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          Logout
        </button>
      </div>
    </aside>
  );
}

// ── Create Bug Modal ──────────────────────────
function CreateBugModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ title:"", description:"", priority:"medium", severity:"medium" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      await bugAPI.create(form);
      onCreated();
      onClose();
    } catch(err){ setError(err.message); setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Report New Bug</span>
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
        <form className="modal-form" onSubmit={submit}>
          <div className="form-field">
            <label className="form-label">Bug Title *</label>
            <input className="form-input" placeholder="Brief description of the bug"
              value={form.title} onChange={e=>set("title",e.target.value)} required/>
          </div>
          <div className="form-field">
            <label className="form-label">Description *</label>
            <textarea className="form-textarea" placeholder="Steps to reproduce, expected vs actual behaviour..."
              value={form.description} onChange={e=>set("description",e.target.value)} required/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
            <div className="form-field">
              <label className="form-label">Priority</label>
              <select className="form-select" value={form.priority} onChange={e=>set("priority",e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Severity</label>
              <select className="form-select" value={form.severity} onChange={e=>set("severity",e.target.value)}>
                <option value="minor">Minor</option>
                <option value="medium">Medium</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          {error && <div className="error-msg"><svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/><path d="M8 5v3.5M8 10.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>{error}</div>}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="btn-spinner" style={{width:14,height:14,borderWidth:2}}/> : "Submit Bug"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Assign Bug Modal ──────────────────────────
function AssignModal({ bug, developers, onClose, onDone }) {
  const [devId, setDevId]     = useState("");
  const [priority, setPriority] = useState(bug.priority || "medium");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!devId) { setError("Select a developer"); return; }
    setLoading(true); setError("");
    try {
      await bugAPI.update(bug.id, { assigned_to: devId, priority, status:"assigned" });
      onDone(); onClose();
    } catch(err){ setError(err.message); setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Assign Bug</span>
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div style={{marginBottom:16,padding:"10px 14px",background:"rgba(255,255,255,.04)",borderRadius:9,fontSize:13.5,color:"#8896b3"}}>
          <strong style={{color:"#c8d4e8"}}>{bug.title}</strong>
        </div>
        <form className="modal-form" onSubmit={submit}>
          <div className="form-field">
            <label className="form-label">Assign to Developer *</label>
            <select className="form-select" value={devId} onChange={e=>setDevId(e.target.value)}>
              <option value="">Select developer...</option>
              {developers.map(d=><option key={d.id} value={d.id}>{d.name || d.username} ({d.email})</option>)}
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Priority</label>
            <select className="form-select" value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          {error && <div className="error-msg"><svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/></svg>{error}</div>}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="btn-spinner" style={{width:14,height:14,borderWidth:2}}/> : "Assign Bug"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Bug Table ─────────────────────────────────
function BugTable({ bugs, role, onRefresh, developers }) {
  const [assignBug, setAssignBug] = useState(null);
  const user = getCurrentUser();

  const updateStatus = async (id, status) => {
    try { await bugAPI.update(id, { status }); onRefresh(); }
    catch(e){ alert(e.message); }
  };

  if (!bugs.length) return (
    <div className="empty-state">
      <svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5"/><path d="M20 12v9M20 25h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
      <p>No bugs found.</p>
    </div>
  );

  return (
    <>
      {assignBug && <AssignModal bug={assignBug} developers={developers}
        onClose={()=>setAssignBug(null)} onDone={onRefresh}/>}
      <div className="bug-table-wrap">
        <table className="bug-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              {role==="manager" && <th>Assigned To</th>}
              {role==="tester"  && <th>Reporter</th>}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bugs.map(bug=>(
              <tr key={bug.id}>
                <td className="bug-title-cell">{bug.title}</td>
                <td><StatusBadge status={bug.status}/></td>
                <td><Priority p={bug.priority}/></td>
                {role==="manager" && <td>{bug.assigned_to_name || <span style={{color:"#3a4a6a"}}>Unassigned</span>}</td>}
                {role==="tester"  && <td>{bug.created_by_name || "—"}</td>}
                <td>
                  <div className="action-btns">
                    {/* TESTER actions */}
                    {role==="tester" && bug.status==="resolved" && (
                      <>
                        <button className="btn-action btn-action-green" onClick={()=>updateStatus(bug.id,"closed")}>Close ✓</button>
                        <button className="btn-action btn-action-red"   onClick={()=>updateStatus(bug.id,"reopened")}>Reopen</button>
                      </>
                    )}
                    {/* DEVELOPER actions */}
                    {role==="developer" && bug.status==="assigned" && (
                      <button className="btn-action btn-action-blue" onClick={()=>updateStatus(bug.id,"in_progress")}>Start Work</button>
                    )}
                    {role==="developer" && bug.status==="in_progress" && (
                      <button className="btn-action btn-action-green" onClick={()=>updateStatus(bug.id,"resolved")}>Mark Resolved</button>
                    )}
                    {role==="developer" && bug.status==="reopened" && (
                      <button className="btn-action btn-action-blue" onClick={()=>updateStatus(bug.id,"in_progress")}>Re-open Work</button>
                    )}
                    {/* MANAGER actions */}
                    {role==="manager" && (bug.status==="open" || bug.status==="reopened") && (
                      <button className="btn-action btn-action-blue" onClick={()=>setAssignBug(bug)}>Assign</button>
                    )}
                    {role==="manager" && bug.status==="assigned" && (
                      <button className="btn-action btn-action-amber" onClick={()=>setAssignBug(bug)}>Reassign</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ── MAIN DASHBOARD ────────────────────────────
export default function Dashboard() {
  const navigate  = useNavigate();
  const user      = getCurrentUser();
  const role      = user?.role || "";

  const [active,     setActive]     = useState("dashboard");
  const [bugs,       setBugs]       = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!localStorage.getItem("access")) navigate("/login");
  }, [navigate]);

  const loadBugs = async () => {
    try {
      const data = await bugAPI.list();
      setBugs(Array.isArray(data) ? data : (data.results || []));
    } catch(e) {
      if (e.message.includes("401") || e.message.includes("Session")) {
        navigate("/login");
      }
    } finally { setLoading(false); }
  };

  const loadDevelopers = async () => {
    try {
      const data = await userAPI.developers();
      setDevelopers(Array.isArray(data) ? data : (data.results || []));
    } catch {}
  };

  useEffect(() => {
    loadBugs();
    if (role === "manager") loadDevelopers();
  }, []);

  // When sidebar nav triggers create
  useEffect(() => {
    if (active === "create-bug") { setShowCreate(true); setActive("my-bugs"); }
  }, [active]);

  if (loading) return <div className="page-loading"><span className="btn-spinner"/></div>;

  // Filter bugs by role/view
  const myBugs = role==="tester"
    ? bugs.filter(b=>b.created_by===user?.id || b.created_by_name===user?.name)
    : role==="developer"
    ? bugs.filter(b=>b.assigned_to===user?.id || b.assigned_to_name===user?.name)
    : bugs;

  const viewBugs = (active==="my-bugs" || active==="assign") ? myBugs : bugs;

  // Stats
  const counts = {
    open:       bugs.filter(b=>b.status==="open").length,
    assigned:   bugs.filter(b=>b.status==="assigned").length,
    inProgress: bugs.filter(b=>b.status==="in_progress").length,
    resolved:   bugs.filter(b=>b.status==="resolved").length,
    closed:     bugs.filter(b=>b.status==="closed").length,
    reopened:   bugs.filter(b=>b.status==="reopened").length,
  };

  const roleClass = { tester:"role-tester", developer:"role-developer", manager:"role-manager" }[role] || "";
  const initials  = (user?.name||"U").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

  // ── Dashboard overview cards by role
  const dashboardContent = () => (
    <>
      <div className="stats-row">
        {role==="tester" && <>
          <StatCard color="#fbbf24" label="Open Bugs"     num={counts.open}       icon="open"/>
          <StatCard color="#818cf8" label="Assigned"      num={counts.assigned}   icon="assigned"/>
          <StatCard color="#38bdf8" label="In Progress"   num={counts.inProgress} icon="progress"/>
          <StatCard color="#34d399" label="Resolved"      num={counts.resolved}   icon="resolved"/>
          <StatCard color="#64748b" label="Closed"        num={counts.closed}     icon="closed"/>
        </>}
        {role==="developer" && <>
          <StatCard color="#818cf8" label="Assigned to Me"  num={myBugs.filter(b=>b.status==="assigned").length}   icon="assigned"/>
          <StatCard color="#38bdf8" label="In Progress"     num={myBugs.filter(b=>b.status==="in_progress").length} icon="progress"/>
          <StatCard color="#34d399" label="Resolved by Me"  num={myBugs.filter(b=>b.status==="resolved").length}   icon="resolved"/>
          <StatCard color="#f87171" label="Reopened"        num={myBugs.filter(b=>b.status==="reopened").length}   icon="reopened"/>
        </>}
        {role==="manager" && <>
          <StatCard color="#fbbf24" label="Total Open"    num={counts.open}       icon="open"/>
          <StatCard color="#818cf8" label="Assigned"      num={counts.assigned}   icon="assigned"/>
          <StatCard color="#38bdf8" label="In Progress"   num={counts.inProgress} icon="progress"/>
          <StatCard color="#34d399" label="Resolved"      num={counts.resolved}   icon="resolved"/>
          <StatCard color="#64748b" label="Closed"        num={counts.closed}     icon="closed"/>
          <StatCard color="#f87171" label="Reopened"      num={counts.reopened}   icon="reopened"/>
        </>}
      </div>

      <div className="section-header">
        <span className="section-title">
          {role==="tester" ? "Recent Bug Reports" : role==="developer" ? "My Assigned Bugs" : "All Bugs Overview"}
        </span>
        {role==="tester" && (
          <button className="btn-primary" onClick={()=>setShowCreate(true)}>
            <svg viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            Report Bug
          </button>
        )}
      </div>
      <BugTable bugs={role==="developer" ? myBugs : bugs.slice(0,10)}
        role={role} onRefresh={loadBugs} developers={developers}/>
    </>
  );

  const pageTitle = {
    dashboard:  role==="tester" ? "Tester Dashboard" : role==="developer" ? "Developer Dashboard" : "Manager Dashboard",
    "my-bugs":  role==="tester" ? "My Bug Reports"   : "My Assigned Bugs",
    "all-bugs": "All Bugs",
    assign:     "Assign Bugs",
  }[active] || "Dashboard";

  const pageSubtitle = {
    dashboard: "Overview of your bug tracking activity",
    "my-bugs": role==="tester" ? "Bugs you have reported" : "Bugs assigned to you",
    "all-bugs":"Full list of all bugs in the system",
    assign:    "Assign open bugs to developers",
  }[active] || "";

  return (
    <div className="dash-root">
      {showCreate && <CreateBugModal onClose={()=>setShowCreate(false)} onCreated={loadBugs}/>}

      <Sidebar role={role} active={active} setActive={setActive}/>

      <div className="dash-main">
        <header className="dash-header">
          <div className="dash-header-left">
            <h2>{pageTitle}</h2>
            <p>{pageSubtitle}</p>
          </div>
          <div className="header-user">
            <div className="user-info">
              <div className="user-name">{user?.name || user?.username}</div>
              <div className="user-role"><span className={`role-badge ${roleClass}`}>{role}</span></div>
            </div>
            <div className="user-avatar">{initials}</div>
          </div>
        </header>

        <div className="dash-body">
          {active==="dashboard" && dashboardContent()}
          {(active==="my-bugs") && (
            <>
              <div className="section-header">
                <span className="section-title">{pageTitle}</span>
                {role==="tester" && (
                  <button className="btn-primary" onClick={()=>setShowCreate(true)}>
                    <svg viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Report Bug
                  </button>
                )}
              </div>
              <BugTable bugs={myBugs} role={role} onRefresh={loadBugs} developers={developers}/>
            </>
          )}
          {active==="all-bugs" && (
            <>
              <div className="section-header">
                <span className="section-title">All Bugs ({bugs.length})</span>
              </div>
              <BugTable bugs={bugs} role={role} onRefresh={loadBugs} developers={developers}/>
            </>
          )}
          {active==="assign" && (
            <>
              <div className="section-header">
                <span className="section-title">Unassigned / Reopened Bugs</span>
              </div>
              <BugTable bugs={bugs.filter(b=>b.status==="open"||b.status==="reopened")}
                role={role} onRefresh={loadBugs} developers={developers}/>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Stat Card helper ──────────────────────────
function StatCard({ color, label, num, icon }) {
  const icons = {
    open:     <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    assigned: <svg viewBox="0 0 20 20" fill="none"><circle cx="8" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M3 17c0-3 2.239-5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M13 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    progress: <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2"/><path d="M10 6v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    resolved: <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M6 10l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    closed:   <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    reopened: <svg viewBox="0 0 20 20" fill="none"><path d="M4 10a6 6 0 106-6H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 4l2 2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  };
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={{background:`${color}22`}}>
        <span style={{color}}>{icons[icon]}</span>
      </div>
      <div className="stat-card-num">{num}</div>
      <div className="stat-card-label">{label}</div>
    </div>
  );
}

import React, { useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { jobs, stats } from "./data";

const Icon = ({ children }) => <span className="icon">{children}</span>;

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">✚</span> HealthHire</Link>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/jobs">Find Jobs</NavLink>
        <NavLink to="/employer/register">For Employers</NavLink>
      </nav>
      <div className="nav-actions">
        <Link className="btn btn-outline small" to="/login">Login</Link>
        <Link className="btn btn-primary small" to="/register">Register</Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="brand footer-brand"><span className="brand-mark">✚</span> HealthHire</div>
        <p>Connecting healthcare organizations with skilled professionals.</p>
      </div>
      <div><h4>For Job Seekers</h4><Link to="/jobs">Find Jobs</Link><Link to="/seeker/dashboard">Dashboard</Link></div>
      <div><h4>For Employers</h4><Link to="/employer/register">Register</Link><Link to="/employer/dashboard">Employer Portal</Link></div>
      <div><h4>Administration</h4><Link to="/admin/dashboard">Admin Portal</Link></div>
    </footer>
  );
}

function Layout({ children }) {
  return <><Navbar />{children}<Footer /></>;
}

function Home() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  return (
    <Layout>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">HEALTHCARE CAREERS, SIMPLIFIED</span>
          <h1>Find your next <span>healthcare career</span></h1>
          <p>Connect with hospitals, clinics, diagnostic centers and pharmaceutical companies hiring healthcare professionals.</p>
          <div className="hero-buttons">
            <Link className="btn btn-primary" to="/jobs">Find Healthcare Jobs</Link>
            <Link className="btn btn-white" to="/employer/post-job">Post a Job</Link>
          </div>
        </div>
        <div className="hero-card">
          <div className="floating-card top"><span>🩺</span><div><b>12,000+</b><small>Healthcare jobs</small></div></div>
          <div className="doctor-illustration">⚕</div>
          <div className="floating-card bottom"><span>✓</span><div><b>2,500+</b><small>Professionals hired</small></div></div>
        </div>
      </section>

      <section className="search-panel">
        <div>
          <label>Job title or keyword</label>
          <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="e.g. Nurse, Doctor, Pharmacist" />
        </div>
        <div>
          <label>Location</label>
          <input placeholder="e.g. Hyderabad" />
        </div>
        <button className="btn btn-primary search-btn" onClick={() => navigate(`/jobs${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ""}`)}>Search Jobs</button>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE OPPORTUNITIES</span><h2>Popular healthcare categories</h2></div></div>
        <div className="category-grid">
          {[
            ["🩺","Doctors","Medical and clinical roles"],
            ["👩‍⚕️","Nurses","Nursing & patient care"],
            ["💊","Pharmacists","Pharmacy opportunities"],
            ["🔬","Lab Technicians","Diagnostics & laboratory"],
            ["🏥","Medical Officers","Hospital operations"]
          ].map(([icon,title,desc]) => <Link key={title} to={`/jobs?category=${encodeURIComponent(title.replace("Doctors","Doctor").replace("Nurses","Nurse").replace("Pharmacists","Pharmacist").replace("Lab Technicians","Lab Technician"))}`} className="category-card"><span>{icon}</span><h3>{title}</h3><p>{desc}</p><b>Explore →</b></Link>)}
        </div>
      </section>

      <section className="section light-section">
        <div className="section-heading"><div><span className="eyebrow">LATEST OPENINGS</span><h2>Featured healthcare jobs</h2></div><Link to="/jobs" className="text-link">View all jobs →</Link></div>
        <div className="job-grid">{jobs.slice(0,3).map(job => <JobCard key={job.id} job={job} />)}</div>
      </section>

      <section className="cta">
        <div><span className="eyebrow">FOR HEALTHCARE ORGANIZATIONS</span><h2>Find the right talent for your team</h2><p>Post openings and connect with qualified healthcare professionals.</p></div>
        <Link className="btn btn-white" to="/employer/post-job">Post a Job</Link>
      </section>
    </Layout>
  );
}

function JobCard({ job }) {
  return <article className="job-card">
    <div className="company-logo">{job.company.charAt(0)}</div>
    <div className="job-main"><span className="job-category">{job.category}</span><h3>{job.title}</h3><p className="company">{job.company}</p>
      <div className="job-meta"><span>📍 {job.location}</span><span>◷ {job.type}</span><span>▣ {job.experience}</span></div>
      <div className="job-bottom"><b>{job.salary}</b><Link className="btn btn-outline small" to={`/jobs/${job.id}`}>View Details</Link></div>
    </div>
  </article>;
}

function Jobs() {
  const params = new URLSearchParams(window.location.search);
  const initialKeyword = params.get("keyword") || "";
  const initialCategory = params.get("category") || "";
  const [keyword, setKeyword] = useState(initialKeyword);
  const [category, setCategory] = useState(initialCategory);
  const filtered = useMemo(() => jobs.filter(j => (!keyword || `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(keyword.toLowerCase())) && (!category || j.category === category)), [keyword, category]);
  return <Layout>
    <div className="page-banner"><span className="eyebrow">HEALTHCARE OPPORTUNITIES</span><h1>Find your next job</h1><p>Search openings from trusted healthcare organizations.</p></div>
    <main className="content">
      <div className="filter-bar"><input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Search by job title, company or keyword" /><input placeholder="Location" /><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All Categories</option><option>Doctor</option><option>Nurse</option><option>Pharmacist</option><option>Lab Technician</option></select></div>
      <div className="results-header"><h2>{filtered.length} Jobs Found</h2><span>Showing latest opportunities</span></div>
      <div className="job-list">{filtered.map(job => <JobCard key={job.id} job={job} />)}</div>
      {!filtered.length && <div className="empty"><h3>No jobs found</h3><p>Try another keyword or category.</p></div>}
    </main>
  </Layout>;
}

function JobDetails() {
  const { id } = useParams();
  const job = jobs.find(j => j.id === Number(id)) || jobs[0];
  const [applied, setApplied] = useState(false);
  return <Layout>
    <main className="content details-layout">
      <div>
        <Link to="/jobs" className="back-link">← Back to jobs</Link>
        <div className="details-card">
          <div className="details-head"><div className="company-logo large">{job.company.charAt(0)}</div><div><span className="job-category">{job.category}</span><h1>{job.title}</h1><p className="company">{job.company} · {job.location}</p></div></div>
          <div className="detail-stats"><span><b>Experience</b>{job.experience}</span><span><b>Job Type</b>{job.type}</span><span><b>Salary</b>{job.salary}</span></div>
          <h2>Job Description</h2><p>{job.description}</p>
          <h2>Requirements</h2><ul>{job.requirements.map(r=><li key={r}>{r}</li>)}</ul>
          <h2>Responsibilities</h2><ul><li>Provide quality patient care and support.</li><li>Maintain accurate medical records and documentation.</li><li>Coordinate with doctors and healthcare teams.</li><li>Follow organizational quality and safety standards.</li></ul>
        </div>
      </div>
      <aside className="apply-card"><h3>Interested in this role?</h3><p>Submit your application to the employer.</p>{applied ? <div className="success">✓ Application submitted successfully!</div> : <button className="btn btn-primary full" onClick={()=>setApplied(true)}>Apply Now</button>}<hr/><small>Static Phase 1 demo — application data will be connected to the backend in the next phase.</small></aside>
    </main>
  </Layout>;
}

function Register() {
  return <Layout><div className="page-banner compact"><span className="eyebrow">JOIN HEALTHHIRE</span><h1>Create your account</h1><p>Choose how you want to use the healthcare job portal.</p></div><div className="role-grid content">
    <Link to="/seeker/register" className="role-card"><span className="role-icon">👩‍⚕️</span><h2>Job Seeker</h2><p>Create a profile, upload your resume, search jobs and apply to healthcare opportunities.</p><b>Create Job Seeker Account →</b></Link>
    <Link to="/employer/register" className="role-card"><span className="role-icon">🏥</span><h2>Employer</h2><p>Register your hospital, clinic or company and post jobs to find qualified professionals.</p><b>Register as Employer →</b></Link>
  </div></Layout>;
}

function FormPage({ type }) {
  const isEmployer = type === "employer";
  const [submitted,setSubmitted]=useState(false);
  if (submitted) return <Layout><div className="form-wrap"><div className="success-box"><div className="success-icon">✓</div><h1>Registration successful!</h1><p>Your static demo account has been created.</p><Link className="btn btn-primary" to="/login">Continue to Login</Link></div></div></Layout>;
  return <Layout><div className="form-wrap"><div className="form-card"><span className="eyebrow">{isEmployer ? "EMPLOYER REGISTRATION" : "JOB SEEKER REGISTRATION"}</span><h1>{isEmployer ? "Register your organization" : "Create your professional profile"}</h1><p className="form-sub">{isEmployer ? "Connect your healthcare organization with qualified professionals." : "Create your profile and discover your next healthcare opportunity."}</p>
    <div className="form-grid">
      <Field label={isEmployer ? "Hospital / Company Name" : "Full Name"} placeholder={isEmployer ? "Apollo Healthcare" : "Your full name"} />
      {isEmployer ? <Field label="Organization Type" select options={["Hospital","Clinic","Pharmaceutical Company","Diagnostic Center","Healthcare Organization"]}/> : <Field label="Professional Type" select options={["Doctor","Nurse","Pharmacist","Lab Technician","Medical Officer","Other"]}/>}
      <Field label="Email" placeholder="name@example.com" type="email"/><Field label="Phone" placeholder="+91 98765 43210"/>
      <Field label="Location" placeholder="Hyderabad"/>{isEmployer ? <Field label="Website" placeholder="https://example.com"/> : <><Field label="Qualification" placeholder="MBBS / B.Sc Nursing / B.Pharm"/><Field label="Experience" placeholder="2 years"/></>}
      <Field label="Password" placeholder="••••••••" type="password"/><Field label="Confirm Password" placeholder="••••••••" type="password"/>
    </div>
    <button className="btn btn-primary full" onClick={()=>setSubmitted(true)}>{isEmployer ? "Create Employer Account" : "Create Job Seeker Account"}</button>
    <p className="form-footer">Already have an account? <Link to="/login">Login</Link></p>
  </div></div></Layout>;
}

function Field({label,placeholder,select,options,type="text"}) {
  return <label className="field"><span>{label}</span>{select ? <select><option>{options[0]}</option>{options.slice(1).map(o=><option key={o}>{o}</option>)}</select> : <input type={type} placeholder={placeholder}/>}</label>;
}

function Login() {
  const navigate=useNavigate();
  return <Layout><div className="form-wrap"><div className="form-card login-card"><span className="eyebrow">WELCOME BACK</span><h1>Login to HealthHire</h1><p className="form-sub">Access your healthcare job portal.</p><Field label="Email" placeholder="name@example.com" type="email"/><Field label="Password" placeholder="••••••••" type="password"/><div className="login-options"><label><input type="checkbox"/> Remember me</label><a href="#forgot">Forgot Password?</a></div><button className="btn btn-primary full" onClick={()=>navigate("/seeker/dashboard")}>Login</button><p className="form-footer">Don't have an account? <Link to="/register">Register now</Link></p><div className="demo-login"><b>Demo access</b><span>Use any email/password. Login opens the Job Seeker dashboard.</span><span>Employer and Admin dashboards are available from the portal footer.</span></div></div></div></Layout>;
}

function DashboardShell({ role, children }) {
  const items = role==="Employer" ? [["Dashboard","/employer/dashboard"],["Post Job","/employer/post-job"],["My Jobs","/employer/jobs"],["Applications","/employer/applications"],["Interviews","/employer/interviews"],["Profile","/employer/profile"]] : role==="Admin" ? [["Dashboard","/admin/dashboard"],["Users","/admin/users"],["Employers","/admin/employers"],["Job Approvals","/admin/jobs"],["Reports","/admin/reports"],["Settings","/admin/settings"]] : [["Dashboard","/seeker/dashboard"],["Search Jobs","/jobs"],["My Applications","/seeker/applications"],["Saved Jobs","/seeker/saved"],["My Profile","/seeker/profile"],["Resume","/seeker/resume"]];
  return <div className="dashboard"><aside className="sidebar"><Link to="/" className="brand sidebar-brand"><span className="brand-mark">✚</span> HealthHire</Link><div className="role-label">{role} Portal</div>{items.map(([name,path])=><NavLink key={name} to={path} end={name==="Dashboard"} className="side-link">{name}</NavLink>)}<Link className="side-link logout" to="/">Logout</Link></aside><section className="dash-content">{children}</section></div>;
}

function Stat({label,value,icon}) { return <div className="stat"><span className="stat-icon">{icon}</span><div><b>{value}</b><span>{label}</span></div></div>; }

function EmployerDashboard() {
  return <DashboardShell role="Employer"><DashboardTop title="Employer Dashboard" subtitle="Welcome back, Apollo Healthcare" action="/employer/post-job" actionText="+ Post New Job"/><div className="stat-grid"><Stat label="Total Jobs" value="12" icon="📋"/><Stat label="Applications" value="156" icon="👥"/><Stat label="Interviews" value="24" icon="📅"/><Stat label="Hired" value="8" icon="✓"/></div><Panel title="Recent Jobs" link="/employer/jobs"><Table headers={["Job Title","Applications","Status","Action"]} rows={[["Senior Staff Nurse","45","Active","View"],["Medical Officer","32","Active","View"],["Lab Technician","18","Pending","Review"],["Clinical Pharmacist","26","Active","View"]]}/></Panel></DashboardShell>;
}

function SeekerDashboard() {
  return <DashboardShell role="Job Seeker"><DashboardTop title="Job Seeker Dashboard" subtitle="Welcome back, Rahul"/><div className="profile-progress"><div><b>Profile Completion</b><span>80%</span></div><div className="progress"><i style={{width:"80%"}}/></div></div><div className="stat-grid"><Stat label="Applications" value="8" icon="📄"/><Stat label="Interviews" value="2" icon="📅"/><Stat label="Saved Jobs" value="5" icon="🔖"/><Stat label="Profile Views" value="36" icon="👁"/></div><Panel title="Recommended Jobs" link="/jobs"><div className="mini-job-list">{jobs.slice(0,3).map(j=><div className="mini-job" key={j.id}><div className="company-logo">{j.company[0]}</div><div><b>{j.title}</b><span>{j.company} · {j.location}</span></div><Link to={`/jobs/${j.id}`}>View Job →</Link></div>)}</div></Panel></DashboardShell>;
}

function AdminDashboard() {
  return <DashboardShell role="Admin"><DashboardTop title="Admin Dashboard" subtitle="Monitor and manage the HealthHire platform."/><div className="stat-grid"><Stat label="Total Users" value={stats.users.toLocaleString()} icon="👥"/><Stat label="Employers" value={stats.employers} icon="🏥"/><Stat label="Jobs" value={stats.jobs} icon="📋"/><Stat label="Applications" value={stats.applications.toLocaleString()} icon="📄"/></div><div className="admin-grid"><Panel title="Pending Employer Approvals"><Table headers={["Company","Type","Status","Action"]} rows={[["Apollo Healthcare","Hospital","Pending","Approve"],["MediCare Labs","Diagnostic","Pending","Approve"],["HealthPlus Pharma","Pharma","Pending","Approve"]]}/></Panel><Panel title="Pending Job Approvals"><Table headers={["Job","Company","Status","Action"]} rows={[["Staff Nurse","Apollo Healthcare","Pending","Review"],["Medical Officer","City Hospital","Pending","Review"],["Lab Technician","HealthPlus","Pending","Review"]]}/></Panel></div></DashboardShell>;
}

function DashboardTop({title,subtitle,action,actionText}) { return <div className="dash-top"><div><span className="eyebrow">HEALTHHIRE</span><h1>{title}</h1><p>{subtitle}</p></div>{action&&<Link className="btn btn-primary" to={action}>{actionText}</Link>}</div>; }
function Panel({title,link,children}) { return <div className="panel"><div className="panel-head"><h2>{title}</h2>{link&&<Link to={link}>View All →</Link>}</div>{children}</div>; }
function Table({headers,rows}) { return <div className="table-wrap"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{j===2?<span className={`status ${String(c).toLowerCase()}`}>{c}</span>:j===r.length-1?<button className="table-action">{c}</button>:c}</td>)}</tr>)}</tbody></table></div>; }

function PostJob() {
  const [posted,setPosted]=useState(false);
  return <DashboardShell role="Employer"><DashboardTop title="Post a New Job" subtitle="Create a job opening for healthcare professionals."/><div className="panel form-panel">{posted?<div className="success-box inline"><div className="success-icon">✓</div><h2>Job posted successfully!</h2><p>Your job has been submitted for admin approval.</p><button className="btn btn-primary" onClick={()=>setPosted(false)}>Post Another Job</button></div>:<><div className="form-grid"><Field label="Job Title" placeholder="e.g. Senior Staff Nurse"/><Field label="Job Category" select options={["Nurse","Doctor","Pharmacist","Lab Technician","Medical Officer"]}/><Field label="Location" placeholder="Hyderabad"/><Field label="Employment Type" select options={["Full Time","Part Time","Contract","Internship"]}/><Field label="Experience Required" placeholder="2-5 Years"/><Field label="Salary" placeholder="₹4 - ₹7 LPA"/><Field label="Number of Vacancies" placeholder="5"/></div><label className="field"><span>Job Description</span><textarea placeholder="Describe the role, responsibilities and expectations..."/></label><label className="field"><span>Requirements</span><textarea placeholder="List qualifications, experience and skills..."/></label><button className="btn btn-primary" onClick={()=>setPosted(true)}>Publish Job</button></>}</div></DashboardShell>;
}

function Placeholder({role,title}) { return <DashboardShell role={role}><DashboardTop title={title} subtitle="This Phase 1 screen is ready for backend integration."/><div className="empty dashboard-empty"><h2>{title}</h2><p>The static portal navigation is complete. This module can be connected to APIs in the next phase.</p></div></DashboardShell>; }

export default function App() {
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/jobs" element={<Jobs/>}/>
    <Route path="/jobs/:id" element={<JobDetails/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/employer/register" element={<FormPage type="employer"/>}/>
    <Route path="/seeker/register" element={<FormPage type="seeker"/>}/>
    <Route path="/employer/dashboard" element={<EmployerDashboard/>}/>
    <Route path="/employer/post-job" element={<PostJob/>}/>
    <Route path="/employer/jobs" element={<Placeholder role="Employer" title="My Jobs"/>}/>
    <Route path="/employer/applications" element={<Placeholder role="Employer" title="Applications"/>}/>
    <Route path="/employer/interviews" element={<Placeholder role="Employer" title="Interviews"/>}/>
    <Route path="/employer/profile" element={<Placeholder role="Employer" title="Employer Profile"/>}/>
    <Route path="/seeker/dashboard" element={<SeekerDashboard/>}/>
    <Route path="/seeker/applications" element={<Placeholder role="Job Seeker" title="My Applications"/>}/>
    <Route path="/seeker/saved" element={<Placeholder role="Job Seeker" title="Saved Jobs"/>}/>
    <Route path="/seeker/profile" element={<Placeholder role="Job Seeker" title="My Profile"/>}/>
    <Route path="/seeker/resume" element={<Placeholder role="Job Seeker" title="Resume"/>}/>
    <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
    <Route path="/admin/users" element={<Placeholder role="Admin" title="Users"/>}/>
    <Route path="/admin/employers" element={<Placeholder role="Admin" title="Employers"/>}/>
    <Route path="/admin/jobs" element={<Placeholder role="Admin" title="Job Approvals"/>}/>
    <Route path="/admin/reports" element={<Placeholder role="Admin" title="Reports"/>}/>
    <Route path="/admin/settings" element={<Placeholder role="Admin" title="Settings"/>}/>
  </Routes>;
}
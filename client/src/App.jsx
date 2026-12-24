import { Routes, Route, useNavigate } from 'react-router-dom'
import JobDetails from './pages/JobDetails'
import './App.css'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PostJob from './pages/PostJob'
import { useState, useEffect } from 'react'
import axios from 'axios'


function Home() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
  const fetchJobs = async () => {
    try {
      const { data } = await axios.get('https://jobnest-api-t8mk.onrender.com/api/jobs')
      setJobs(data)
    } catch {
      setError('Unable to load jobs. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  fetchJobs()
}, [])

  return (
    <div className="app">
      <nav className="navbar">
  <h2>Job<span>Nest.</span></h2>

  <div className="nav-links">
    <a href="/">Home</a>
    <a href="/#jobs">Find Jobs</a>
    <a href="/#companies">Companies</a>
  </div>

  <div className="nav-buttons">
    {localStorage.getItem('token') ? (
      <>
        <button
          className="login-btn"
          onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </button>

        <button
          className="post-btn"
          onClick={() => {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.reload()
          }}
        >
          Logout
        </button>
      </>
    ) : (
      <>
        <button
          className="login-btn"
          onClick={() => navigate('/login')}
        >
          Login
        </button>

        <button
          className="post-btn"
          onClick={() => navigate('/register')}
        >
          Sign Up
        </button>
      </>
    )}
  </div>
</nav>

      <main className="hero">
        <div className="hero-content">
          <p className="tagline">YOUR CAREER STARTS HERE</p>

          <h1>
            Find your <span>dream job</span>
            <br />
            and build your future.
          </h1>

          <p className="description">
            Discover opportunities that match your skills,
            passion and ambitions.
          </p>

          <div className="search-box">
            <input placeholder="Job title or keyword" />
            <input placeholder="Location" />
            <button>Search Jobs</button>
          </div>

          <p className="popular">
            Popular: Developer · Designer · Marketing · Remote
          </p>
        </div>
      </main>

      <section className="featured-jobs" id="jobs">
        <div className="section-heading">
          <div>
            <p>CAREER OPPORTUNITIES</p>
            <h2>Featured Jobs</h2>
          </div>
          <button className="view-all">View all jobs →</button>
        </div>

        <div className="jobs-grid">
  {loading && <p>Loading jobs...</p>}

  {error && <p className="auth-error">{error}</p>}

  {!loading && !error && jobs.length === 0 && (
    <p>No jobs available yet.</p>
  )}

  {jobs.map((job) => (
    <div className="job-card" key={job._id}>
      <div className="job-icon">💼</div>
      <span className="job-type">{job.type}</span>
      <h3>{job.title}</h3>
      <p className="company-name">{job.company}</p>

      <div className="job-info">
        <span>📍 {job.location}</span>
        <strong>{job.salary}</strong>
      </div>

      <button
        className="apply-btn"
        onClick={() => navigate(`/jobs/${job._id}`)}
      >
        View Details →
      </button>
    </div>
  ))}
</div>
      </section>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/post-job" element={<PostJob />} />
    </Routes>
  )
}

export default App

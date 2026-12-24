
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import axios from 'axios'
import {
  Briefcase,
  PlusCircle,
  Users,
  MapPin,
  Wallet, 
  Trash2,
} from 'lucide-react'

function CompanyDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingJob, setEditingJob] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [applications, setApplications] = useState([])
const [applicationsLoading, setApplicationsLoading] = useState(true)
const [applicationsError, setApplicationsError] = useState('')

  useEffect(() => {
  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token')

    const headers = {
      Authorization: `Bearer ${token}`,
    }

    // Fetch company jobs
    try {
      const { data } = await axios.get(
        'https://jobnest-api-t8mk.onrender.com/api/jobs/my-jobs',
        { headers }
      )

      setJobs(data)
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to load your jobs.'
      )
    } finally {
      setLoading(false)
    }

    // Fetch received applications separately
    try {
      const { data } = await axios.get(
        'https://jobnest-api-t8mk.onrender.com/api/applications/company',
        { headers }
      )

      setApplications(data)
    } catch (error) {
      setApplicationsError(
        error.response?.data?.message || 'Unable to load applications.'
      )
    } finally {
      setApplicationsLoading(false)
    }
  }

  fetchDashboardData()
}, [])
  const handleDelete = async (jobId) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this job?'
  )

  if (!confirmDelete) return

  try {
    const token = localStorage.getItem('token')

    await axios.delete(
      `https://jobnest-api-t8mk.onrender.com/api/jobs/${jobId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    setJobs((previousJobs) =>
      previousJobs.filter((job) => job._id !== jobId)
    )
  } catch (error) {
    alert(error.response?.data?.message || 'Failed to delete job')
  }
}

  if (!localStorage.getItem('token') || user?.role !== 'company') {
    return <h2>Access denied. Company account required.</h2>
  }

  const handleEdit = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('token')

    const { data } = await axios.put(
      `https://jobnest-api-t8mk.onrender.com/api/jobs/${editingJob}`,
      {
  ...editForm,
  requirements: editForm.requirements
    .split('\n')
    .filter((item) => item.trim()),
},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job._id === editingJob ? data.job : job
      )
    )

    setEditingJob(null)
  } catch (error) {
    alert(error.response?.data?.message || 'Failed to update job')
  }
}

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p>COMPANY WORKSPACE</p>
          <h1>Welcome, {user.companyName}!</h1>
          <span>Manage your job opportunities.</span>
        </div>

        <button onClick={() => navigate('/post-job')}>
          <PlusCircle size={18} /> Post a Job
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <Briefcase />
          <h3>My Jobs</h3>
          <p>{jobs.length} published jobs</p>
        </div>

        <div className="stat-card">
          <Users />
          <h3>Applications</h3>
          <p>{applications.length} total applications</p>
        </div>
      </div>

      <div className="my-jobs-section">
        <h2>My Posted Jobs</h2>

        {loading && <p>Loading your jobs...</p>}
        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && jobs.length === 0 && (
          <p>You haven't posted any jobs yet.</p>
        )}

        <div className="jobs-grid">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <span className="job-type">{job.type}</span>
              <h3>{job.title}</h3>
              <p className="company-name">{job.company}</p>

              <div className="job-info">
                <span><MapPin size={15} /> {job.location}</span>
                <strong><Wallet size={15} /> {job.salary}</strong>
              </div>

              <button
                className="apply-btn"
                onClick={() => navigate(`/jobs/${job._id}`)}
              >
                View Job
              </button>
              <button
                 className="delete-job-btn"
                  onClick={() => handleDelete(job._id)}
                >
                <Trash2 size={16} /> Delete Job
              </button>
              <button
                className="edit-job-btn"
                onClick={() => {
                setEditingJob(job._id)
                setEditForm({
                title: job.title,
                location: job.location,
                salary: job.salary,
                type: job.type,
                description: job.description,
                requirements: (job.requirements || []).join('\n'),
              })
              }}
              >
                Edit Job
              </button>

              {editingJob === job._id && (
  <form onSubmit={handleEdit} className="edit-job-form">
    <input
      value={editForm.title}
      onChange={(e) =>
        setEditForm({ ...editForm, title: e.target.value })
      }
      placeholder="Job title"
      required
    />

    <input
      value={editForm.location}
      onChange={(e) =>
        setEditForm({ ...editForm, location: e.target.value })
      }
      placeholder="Location"
      required
    />

    <input
      value={editForm.salary}
      onChange={(e) =>
        setEditForm({ ...editForm, salary: e.target.value })
      }
      placeholder="Salary"
      required
    />

    <select
      value={editForm.type}
      onChange={(e) =>
        setEditForm({ ...editForm, type: e.target.value })
      }
    >
      <option>Full-time</option>
      <option>Part-time</option>
      <option>Internship</option>
      <option>Remote</option>
      <option>Hybrid</option>
    </select>

    <textarea
      value={editForm.description}
      onChange={(e) =>
        setEditForm({ ...editForm, description: e.target.value })
      }
      placeholder="Job description"
      required
    />

    <textarea
      value={editForm.requirements}
      onChange={(e) =>
        setEditForm({ ...editForm, requirements: e.target.value })
      }
      placeholder="Requirements (one per line)"
    />

    <button type="submit">Save Changes</button>

    <button type="button" onClick={() => setEditingJob(null)}>
      Cancel
    </button>
  </form>
)}

            </div>
          ))}
        </div>
      </div>
      <div className="my-jobs-section">
  <h2>Received Applications</h2>

  {applicationsLoading && <p>Loading applications...</p>}

  {applicationsError && (
    <p className="auth-error">{applicationsError}</p>
  )}

  {!applicationsLoading &&
    !applicationsError &&
    applications.length === 0 && (
      <p>No applications received yet.</p>
    )}

  <div className="jobs-grid">
    {applications.map((application) => (
      <div className="application-card" key={application._id}>
        <span className="application-job">{application.jobTitle}</span>

        <h3>{application.name}</h3>

        <p>{application.email}</p>
        <p>{application.phone}</p>

        <a
          href={application.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn"
        >
          View Resume
        </a>
      </div>
    ))}
  </div>
</div>
    </div>
  )
}

export default CompanyDashboard

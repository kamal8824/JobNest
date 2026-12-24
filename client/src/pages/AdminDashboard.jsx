
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Users, Briefcase, Trash2 } from 'lucide-react'

function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


  useEffect(() => {
    const fetchData = async () => {
        const token = localStorage.getItem('token')
const headers = { Authorization: `Bearer ${token}` }
      try {
        const [usersResponse, jobsResponse] = await Promise.all([
          axios.get('https://jobnest-api-t8mk.onrender.com/api/users', { headers }),
          axios.get('https://jobnest-api-t8mk.onrender.com/api/jobs'),
        ])

        setUsers(usersResponse.data)
        setJobs(jobsResponse.data)
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to load admin data.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return
const token = localStorage.getItem('token')
const headers = { Authorization: `Bearer ${token}` }
    try {
      await axios.delete(`https://jobnest-api-t8mk.onrender.com/api/users/${id}`, {
        headers,
      })

      setUsers((previous) => previous.filter((user) => user._id !== id))
    } catch (error) {
      alert(error.response?.data?.message || 'Could not delete user.')
    }
  }

  const deleteJob = async (id) => {
    if (!window.confirm('Remove this job listing?')) return
const token = localStorage.getItem('token')
const headers = { Authorization: `Bearer ${token}` }
    try {
      await axios.delete(`https://jobnest-api-t8mk.onrender.com/api/jobs/admin/${id}`, {
        headers,
      })

      setJobs((previous) => previous.filter((job) => job._id !== id))
    } catch (error) {
      alert(error.response?.data?.message || 'Could not delete job.')
    }
  }

  if (loading) return <h2>Loading admin dashboard...</h2>

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p>ADMIN WORKSPACE</p>
          <h1>Admin Dashboard</h1>
          <span>Manage JobNest users and listings.</span>
        </div>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <div className="dashboard-stats">
        <div className="stat-card">
          <Users />
          <h3>Total Users</h3>
          <p>{users.length} registered users</p>
        </div>

        <div className="stat-card">
          <Briefcase />
          <h3>Total Jobs</h3>
          <p>{jobs.length} published jobs</p>
        </div>
      </div>

      <section className="my-jobs-section">
        <h2>Manage Users</h2>

        <div className="jobs-grid">
          {users.map((user) => (
            <div className="application-card" key={user._id}>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>Role: {user.role}</p>
              {user.companyName && <p>{user.companyName}</p>}

              {user.role !== 'admin' && (
                <button
                  className="delete-job-btn"
                  onClick={() => deleteUser(user._id)}
                >
                  <Trash2 size={16} /> Delete User
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="my-jobs-section">
        <h2>Manage Job Listings</h2>

        <div className="jobs-grid">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <p>{job.location}</p>

              <button
                className="delete-job-btn"
                onClick={() => deleteJob(job._id)}
              >
                <Trash2 size={16} /> Remove Job
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard


import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Briefcase, MapPin, CalendarDays } from 'lucide-react'

function JobseekerDashboard() {
  const navigate = useNavigate()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('token')

        const { data } = await axios.get(
          'https://jobnest-api-t8mk.onrender.com/api/applications/my-applications',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        setApplications(data)
      } catch (error) {
        setError(
          error.response?.data?.message ||
          'Unable to load your applications.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  if (loading) return <h2>Loading your applications...</h2>

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>My Dashboard</h1>
          <p>Track your job applications here.</p>
        </div>

        <button onClick={() => navigate('/')}>
          Find Jobs
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{applications.length}</h3>
          <p>Total Applications</p>
        </div>
      </div>

      <section className="applications-section">
        <h2>My Applications</h2>

        {error && <p className="error-message">{error}</p>}

        {!error && applications.length === 0 && (
          <p>You haven't applied for any jobs yet.</p>
        )}

        <div className="applications-grid">
          {applications.map((application) => (
            <div className="application-card" key={application._id}>
              <h3>{application.jobTitle}</h3>

              <p>
                <Briefcase size={16} />
                Application submitted
              </p>

              <p>
                <MapPin size={16} />
                {application.phone}
              </p>

              <p>
                <CalendarDays size={16} />
                {new Date(application.createdAt).toLocaleDateString()}
              </p>

              <a
                href={application.resume}
                target="_blank"
                rel="noreferrer"
              >
                View My Resume
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default JobseekerDashboard

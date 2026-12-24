
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ArrowLeft, MapPin, Briefcase, Wallet } from 'lucide-react'
import axios from 'axios'

function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [applicationError, setApplicationError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [application, setApplication] = useState({
    phone: '',
    resume: '',
  })

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await axios.get(
          `https://jobnest-api-t8mk.onrender.com/api/jobs/${id}`
        )
        setJob(data)
      } catch {
        setError('Job not found or unable to load.')
      } finally {
        setLoading(false)
      }
    }

    fetchJob()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApplicationError('')

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token) {
      navigate('/login')
      return
    }

    if (user?.role !== 'jobseeker') {
      setApplicationError('Only jobseeker accounts can apply.')
      return
    }

    try {
      setSubmitting(true)

      await axios.post(
        'https://jobnest-api-t8mk.onrender.com/api/applications',
        {
          jobId: job._id,
          ...application,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setSubmitted(true)
      setShowForm(false)
    } catch (error) {
      setApplicationError(
        error.response?.data?.message || 'Application submission failed.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <h2>Loading job...</h2>
  if (error || !job) return <h2>{error || 'Job not found'}</h2>

  return (
    <div className="job-details-page">
      <button className="back-btn" onClick={() => navigate('/')}>
        <ArrowLeft size={18} /> Back to jobs
      </button>

      <div className="job-details-card">
        <span className="job-type">{job.type}</span>

        <h1>{job.title}</h1>
        <p className="company-name">{job.company}</p>

        <div className="details-meta">
          <span><MapPin size={17} /> {job.location}</span>
          <span><Briefcase size={17} /> {job.type}</span>
          <span><Wallet size={17} /> {job.salary}</span>
        </div>

        <hr />

        <h2>Job Description</h2>
        <p>{job.description}</p>

        <h2>Requirements</h2>
        <ul>
          {(job.requirements || []).map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </ul>

        {!submitted && (
          <button
            className="apply-btn"
            onClick={() => {
              if (!localStorage.getItem('token')) {
                navigate('/login')
                return
              }
              setShowForm(!showForm)
            }}
          >
            {showForm ? 'Close Form' : 'Apply Now'}
          </button>
        )}

        {showForm && (
          <form className="application-form" onSubmit={handleSubmit}>
            <h2>Apply for this position</h2>

            <input
              type="tel"
              placeholder="Phone Number"
              value={application.phone}
              onChange={(e) =>
                setApplication({ ...application, phone: e.target.value })
              }
              required
            />

            <input
              type="url"
              placeholder="Resume URL"
              value={application.resume}
              onChange={(e) =>
                setApplication({ ...application, resume: e.target.value })
              }
              required
            />

            {applicationError && (
              <p className="auth-error">{applicationError}</p>
            )}

            <button type="submit" className="apply-btn" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        )}

        {submitted && (
          <p className="success-message">
            Application submitted successfully!
          </p>
        )}
      </div>
    </div>
  )
}

export default JobDetails

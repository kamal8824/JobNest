import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function PostJob() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    location: '',
    salary: '',
    type: 'Full-time',
    description: '',
    requirements: '',
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')

      await axios.post(
        'https://jobnest-api-t8mk.onrender.com/api/jobs',
        {
          ...form,
          requirements: form.requirements
            .split('\n')
            .filter((item) => item.trim()),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      navigate('/dashboard')
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to post job')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card post-job-card" onSubmit={handleSubmit}>
        <h1>Post a New Job</h1>
        <p>Find the right talent for your company.</p>

        <input
          name="title"
          placeholder="Job title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Job location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          placeholder="Salary (e.g. ₹4–6 LPA)"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Remote</option>
          <option>Hybrid</option>
        </select>

        <textarea
          name="description"
          placeholder="Describe the job..."
          value={form.description}
          onChange={handleChange}
          required
        />

        <textarea
          name="requirements"
          placeholder={'Requirements (one per line)\nReact.js\nJavaScript\nREST APIs'}
          value={form.requirements}
          onChange={handleChange}
        />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit">Publish Job</button>
      </form>
    </div>
  )
}

export default PostJob
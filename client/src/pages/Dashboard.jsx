import { Navigate } from 'react-router-dom'
import CompanyDashboard from './CompanyDashboard'
import JobseekerDashboard from './JobseekerDashboard'
import AdminDashboard from './AdminDashboard'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  console.log('CURRENT DASHBOARD USER:', user)

  if (!user) return <Navigate to="/login" />

  switch (user.role) {
    case 'company':
      return <CompanyDashboard />
    case 'jobseeker':
      return <JobseekerDashboard />
    case 'admin':
      return <AdminDashboard />
    default:
      return <Navigate to="/" />
  }
}

export default Dashboard
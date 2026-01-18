import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back, {user?.name || user?.email}!</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Account Information</h2>
          <div className="info-item">
            <span className="info-label">Name:</span>
            <span className="info-value">{user?.name || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email}</span>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Authentication Status</h2>
          <div className="status-badge">
            <span className="status-dot"></span>
            Authenticated
          </div>
          <p className="status-description">
            You are successfully logged in. This is a protected route that requires authentication.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>About AuthUI</h2>
          <p>
            This is a frontend-only authentication simulation. All authentication state
            is managed using localStorage. No real backend authentication is involved.
          </p>
          <ul className="feature-list">
            <li>✓ Login with email and password</li>
            <li>✓ Sign up for new accounts</li>
            <li>✓ Password reset functionality</li>
            <li>✓ Protected routes</li>
            <li>✓ Session persistence via localStorage</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard


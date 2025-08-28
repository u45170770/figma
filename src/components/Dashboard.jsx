import { Link } from 'react-router-dom'
import Sidebar from './Sidebar'
import "./Style/Dashboard.css"

const Dashboard = ({ onLogout }) => {
  return (
    <div className="dashboard">
      <Sidebar onLogout={onLogout} />
      <div className="main-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome to Food Website Admin Panel</p>
        </div>
        <div className="dashboard-cards">
          <Link to="/comments" className="dashboard-card">
            <h3>Comments</h3>
            <p>Manage customer comments and reviews</p>
          </Link>
          <Link to="/categories" className="dashboard-card">
            <h3>Categories</h3>
            <p>Manage food categories</p>
          </Link>
          <Link to="/foods" className="dashboard-card">
            <h3>Foods</h3>
            <p>Manage food items and menu</p>
          </Link>
          <Link to="/booktable" className="dashboard-card">
            <h3>Table Bookings</h3>
            <p>Manage table reservations</p>
          </Link>
          <Link to="/contact" className="dashboard-card">
            <h3>Contact Messages</h3>
            <p>View customer contact messages</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

import { Link, useLocation } from 'react-router-dom'
import "./Style/Sidebar.css"
const Sidebar = ({ onLogout }) => {
  const location = useLocation()

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Food Admin</h2>
      </div>
      <nav className="sidebar-nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'active' : ''}
        >
          Dashboard
        </Link>
        <Link 
          to="/comments" 
          className={location.pathname === '/comments' ? 'active' : ''}
        >
          Comments
        </Link>
        <Link 
          to="/categories" 
          className={location.pathname === '/categories' ? 'active' : ''}
        >
          Categories
        </Link>
        <Link 
          to="/foods" 
          className={location.pathname === '/foods' ? 'active' : ''}
        >
          Foods
        </Link>
        <Link 
          to="/booktable" 
          className={location.pathname === '/booktable' ? 'active' : ''}
        >
          Table Bookings
        </Link>
        <Link 
          to="/contact" 
          className={location.pathname === '/contact' ? 'active' : ''}
        >
          Contact Messages
        </Link>
      </nav>
      <div className="sidebar-footer">
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar

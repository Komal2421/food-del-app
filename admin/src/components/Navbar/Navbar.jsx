import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { admin, logout } = useContext(AuthContext)
  const initial = admin?.name?.trim()?.charAt(0)?.toUpperCase() || 'A'

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo-mark">🍅</span>
        <div className="navbar-logo-text">
          <span className="navbar-title">Food Del</span>
          <span className="navbar-subtitle">Admin Panel</span>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-user">
          <span className="navbar-avatar">{initial}</span>
          <div className="navbar-user-meta">
            <span className="navbar-user-name">{admin?.name || 'Admin'}</span>
            <span className="navbar-user-role">Administrator</span>
          </div>
        </div>
        <button className="navbar-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar

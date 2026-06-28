import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { admin, logout } = useContext(AuthContext)

  return (
    <div className="navbar">
      <span className="navbar-logo">🍅 Food Del · Admin</span>
      <div className="navbar-right">
        {admin?.name && <span className="navbar-user">{admin.name}</span>}
        <button className="navbar-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Navbar

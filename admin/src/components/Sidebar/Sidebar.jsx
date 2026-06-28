import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink to="/dashboard" className="sidebar-link">
        <span className="sidebar-icon">📊</span>
        <p>Dashboard</p>
      </NavLink>
      <NavLink to="/add" className="sidebar-link">
        <span className="sidebar-icon">➕</span>
        <p>Add Item</p>
      </NavLink>
      <NavLink to="/list" className="sidebar-link">
        <span className="sidebar-icon">📋</span>
        <p>List Items</p>
      </NavLink>
      <NavLink to="/orders" className="sidebar-link">
        <span className="sidebar-icon">🧾</span>
        <p>Orders</p>
      </NavLink>
    </div>
  )
}

export default Sidebar

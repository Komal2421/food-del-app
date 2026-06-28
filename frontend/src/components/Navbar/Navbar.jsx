import { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Navbar = () => {
  const [menu, setMenu] = useState("home")
  const { getTotalCartAmount, user, logout, setShowLogin, requireAuth } =
    useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();

  const goToCart = () => requireAuth(() => navigate('/cart'));

  // smooth-scroll to a home-page section without putting a #hash in the URL;
  // if we're on another route, go home first, then scroll
  const scrollToSection = (id, label) => {
    setMenu(label)
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scroll, 80)
    } else {
      scroll()
    }
  }

  return (
    <div className='navbar'>
     <Link to='/' onClick={() => setMenu("home")}> <img src={assets.logo} alt="" className="logo"/></Link>

      <ul className="navbar-menu">
        <Link to='/' onClick={() => setMenu("home")} className={menu==="home" ? "active" : ""}>
          home
        </Link>

        <span onClick={() => scrollToSection('explore-menu', 'menu')} className={menu==="menu" ? "active" : ""}>
          menu
        </span>

        <span onClick={() => scrollToSection('footer', 'contact-us')} className={menu==="contact-us" ? "active" : ""}>
          contact us
        </span>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />

        <div className="navbar-search-icon">
          <img src={assets.basket_icon} alt="cart" onClick={goToCart} style={{ cursor: 'pointer' }} />
          <div className={getTotalCartAmount()===0?'':'dot'}></div>
        </div>

        {!user ? (
          <button onClick={() => setShowLogin(true)}>
            sign in
          </button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="profile" />
            <ul className="navbar-profile-dropdown">
              <li onClick={() => navigate('/myorders')}>
                <img src={assets.bag_icon} alt="" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar

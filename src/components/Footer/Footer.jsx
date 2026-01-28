import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>

      <div className="footer-content">

        <div className="footer-content-left">
          <img src={assets.logo} alt=''/>
          <p>
           Tomato brings your favorite meals straight to your doorstep.
  Fresh, fast, and reliable food delivery you can trust.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt=''/>
            <img src={assets.twitter_icon} alt=''/>
            <img src={assets.linkedin_icon} alt=''/>
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-214-456-7839</li>
            <li>contacttomato@gmail.com</li>
          </ul>
        </div>

      </div>  {/* footer-content ends here */}

      <hr />

      <p className="footer-copyright">
        © 2026 FoodDel. All rights reserved.
      </p>

    </div>
  )
}

export default Footer

import { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login")

  const onSubmit = (event) => {
    event.preventDefault()
    // No backend yet — close the popup to simulate a successful auth.
    setShowLogin(false)
  }

  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={onSubmit}>

     
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            src={assets.cross_icon}
            alt="close"
            onClick={() => setShowLogin(false)}
          />
        </div>

        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
            <input type="text" placeholder="Your name" required />
          )}
          <input type="email" placeholder="Your email" required />
          <input type="password" placeholder="Password" required />
        </div>

       
        <button type="submit">
          {currState === "Sign Up" ? "Create account" : "Login"}
        </button>

        
        <label className="login-popup-condition">
          <input type="checkbox" required />
          <span>
            By continuing, I agree to the terms of use & privacy policy.
          </span>
        </label>

       
        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>Login here</span>
          </p>
        )}

      </form>
    </div>
  )
}

export default LoginPopup

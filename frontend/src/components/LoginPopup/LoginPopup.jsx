import { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const LoginPopup = () => {
  const { url, login, setShowLogin } = useContext(StoreContext)
  const [currState, setCurrState] = useState("Login")
  const [data, setData] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setLoading(true)

    const endpoint = currState === "Sign Up" ? "/api/user/register" : "/api/user/login"
    const payload =
      currState === "Sign Up"
        ? data
        : { email: data.email, password: data.password }

    try {
      const res = await fetch(`${url}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await res.json()

      if (result.success) {
        login(result.token, result.user)
        setShowLogin(false)
      } else {
        setError(result.message || "Something went wrong")
      }
    } catch {
      setError("Could not reach the server. Is the backend running?")
    } finally {
      setLoading(false)
    }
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
            <input
              name="name"
              type="text"
              placeholder="Your name"
              value={data.name}
              onChange={onChange}
              required
            />
          )}
          <input
            name="email"
            type="email"
            placeholder="Your email"
            value={data.email}
            onChange={onChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={onChange}
            required
          />
        </div>

        {error && <p className="login-popup-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait…"
            : currState === "Sign Up"
            ? "Create account"
            : "Login"}
        </button>

        <label className="login-popup-condition">
          <input type="checkbox" required />
          <span>
            By continuing, I agree to the terms of use &amp; privacy policy.
            <span className="login-popup-required" title="Required">*</span>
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

import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Login.css'

const Login = () => {
  const { url, login } = useContext(AuthContext)
  const [data, setData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${url}/api/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()

      if (!result.success) {
        setError(result.message || 'Login failed')
      } else if (result.user.role !== 'admin') {
        // a valid customer can log in here, but must not get admin access
        setError('This account does not have admin access.')
      } else {
        login(result.token, result.user)
      }
    } catch {
      setError('Could not reach the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <form className="login-card" onSubmit={onSubmit}>
        <h1 className="login-logo">🍅 Food Del</h1>
        <h2>Admin sign in</h2>

        <input
          name="email"
          type="email"
          placeholder="Email"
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

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="login-hint">Only admin accounts can sign in here.</p>
      </form>
    </div>
  )
}

export default Login

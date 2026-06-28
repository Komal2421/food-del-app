import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Dashboard.css'

const Dashboard = () => {
  const { url, token } = useContext(AuthContext)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(`${url}/api/admin/stats`, { headers: { token } })
        const result = await res.json()
        if (!active) return
        if (result.success) {
          setStats(result.data)
        } else {
          setError(result.message || 'Failed to load stats')
        }
      } catch {
        if (active) setError('Could not reach the server.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [url, token])

  if (loading) return <div className="dashboard"><p className="dash-empty">Loading…</p></div>
  if (error) return <div className="dashboard"><p className="dash-error">{error}</p></div>

  const maxQty = Math.max(1, ...stats.bestSellers.map((b) => b.quantity))

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>

      <div className="dash-cards">
        <div className="dash-card">
          <span className="dash-card-icon">🍽️</span>
          <div>
            <p className="dash-card-value">{stats.totalItems}</p>
            <p className="dash-card-label">Menu items</p>
          </div>
        </div>
        <div className="dash-card">
          <span className="dash-card-icon">🧾</span>
          <div>
            <p className="dash-card-value">{stats.totalOrders}</p>
            <p className="dash-card-label">Orders</p>
          </div>
        </div>
        <div className="dash-card">
          <span className="dash-card-icon">💰</span>
          <div>
            <p className="dash-card-value">${stats.totalRevenue}</p>
            <p className="dash-card-label">Revenue</p>
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <section className="dash-panel">
          <h2>🔥 Best sellers</h2>
          {stats.bestSellers.length === 0 ? (
            <p className="dash-empty">No sales yet.</p>
          ) : (
            <ul className="dash-bestsellers">
              {stats.bestSellers.map((b, i) => (
                <li key={b.name}>
                  <span className="dash-rank">{i + 1}</span>
                  <div className="dash-bar-wrap">
                    <div className="dash-bar-row">
                      <span className="dash-bar-name">{b.name}</span>
                      <span className="dash-bar-qty">{b.quantity} sold · ${b.revenue}</span>
                    </div>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${(b.quantity / maxQty) * 100}%` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="dash-panel">
          <h2>📊 Orders by status</h2>
          {Object.keys(stats.statusBreakdown).length === 0 ? (
            <p className="dash-empty">No orders yet.</p>
          ) : (
            <ul className="dash-status">
              {Object.entries(stats.statusBreakdown).map(([status, count]) => (
                <li key={status}>
                  <span className={`dash-dot dash-dot-${status.replace(/\s+/g, '-').toLowerCase()}`} />
                  <span className="dash-status-name">{status}</span>
                  <span className="dash-status-count">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="dash-panel">
        <h2>🕒 Recent orders</h2>
        {stats.recentOrders.length === 0 ? (
          <p className="dash-empty">No orders yet.</p>
        ) : (
          <div className="dash-recent">
            {stats.recentOrders.map((o) => (
              <div className="dash-recent-row" key={o._id}>
                <span>{o.customer || 'Customer'}</span>
                <span>{o.itemCount} items</span>
                <span className="dash-recent-amount">${o.amount}</span>
                <span className="dash-recent-status">{o.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard

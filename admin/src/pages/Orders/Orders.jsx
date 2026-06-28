import { useContext, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Orders.css'

const STATUSES = ['Food Processing', 'Out for delivery', 'Delivered']

const Orders = () => {
  const { url, token } = useContext(AuthContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(`${url}/api/order/list`, { headers: { token } })
        const result = await res.json()
        if (!active) return
        if (result.success) {
          setOrders(result.data)
        } else {
          setError(result.message || 'Failed to load orders')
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

  const updateStatus = async (orderId, status) => {
    try {
      const res = await fetch(`${url}/api/order/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', token },
        body: JSON.stringify({ orderId, status }),
      })
      const result = await res.json()
      if (result.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? { ...o, status } : o))
        )
      } else {
        setError(result.message || 'Failed to update status')
      }
    } catch {
      setError('Could not reach the server.')
    }
  }

  const visible = useMemo(
    () => (filter === 'All' ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter]
  )

  return (
    <div className="orders">
      <h1 className="page-title">Orders ({visible.length})</h1>

      {error && <p className="orders-error">{error}</p>}

      <div className="orders-controls">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="orders-empty">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="orders-empty">No orders yet.</p>
      ) : visible.length === 0 ? (
        <p className="orders-empty">No orders with status “{filter}”.</p>
      ) : (
        <div className="orders-list">
          {visible.map((order) => (
            <div className="orders-card" key={order._id}>
              <span className="orders-icon">🧾</span>

              <div className="orders-info">
                <p className="orders-items">
                  {order.items.map((it) => `${it.name} x ${it.quantity}`).join(', ')}
                </p>
                <p className="orders-name">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p className="orders-address">
                  {order.address.street}, {order.address.city}, {order.address.state},{' '}
                  {order.address.country} {order.address.zipcode}
                </p>
                <p className="orders-phone">{order.address.phone}</p>
              </div>

              <div className="orders-meta">
                <p>Items: {order.items.length}</p>
                <p className="orders-amount">${order.amount}</p>
              </div>

              <select
                className="orders-status"
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders

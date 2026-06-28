import { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const MyOrders = () => {
  const { url, token, user, handleAuthFailure } = useContext(StoreContext)
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }
    let active = true
    const load = async () => {
      try {
        const res = await fetch(`${url}/api/order/userorders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', token },
        })
        const result = await res.json()
        if (!active) return
        if (result.success) {
          setOrders(result.data)
        } else if (handleAuthFailure(result.message)) {
          navigate('/')
        }
      } catch {
        // network error — leave orders empty
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [url, token, user, navigate, handleAuthFailure])

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      {loading ? (
        <p className="my-orders-empty">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="my-orders-empty">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="my-orders-list">
          {orders.map((order) => (
            <div className="my-orders-item" key={order._id}>
              <span className="my-orders-icon">📦</span>
              <p className="my-orders-items-text">
                {order.items.map((it) => `${it.name} x ${it.quantity}`).join(', ')}
              </p>
              <p>${order.amount}</p>
              <p>Items: {order.items.length}</p>
              <p className="my-orders-status">
                <span>&#x25cf;</span> <b>{order.status}</b>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyOrders

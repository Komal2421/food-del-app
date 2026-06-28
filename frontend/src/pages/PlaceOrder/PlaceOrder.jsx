import { useContext, useEffect, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const EMPTY_ADDRESS = {
  firstName: '',
  lastName: '',
  email: '',
  street: '',
  city: '',
  state: '',
  zipcode: '',
  country: '',
  phone: '',
}

const PlaceOrder = () => {
  const {
    url,
    token,
    user,
    food_list,
    cartItems,
    getCartCount,
    getTotalCartAmount,
    clearCart,
    setShowLogin,
    handleAuthFailure,
  } = useContext(StoreContext)
  const navigate = useNavigate()

  const [address, setAddress] = useState(EMPTY_ADDRESS)
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)

  const totalAmount = getTotalCartAmount()
  const deliveryFee = totalAmount === 0 ? 0 : 2

  // Must be logged in with a non-empty cart to reach checkout.
  // Use the raw cart count (not the priced total) so we don't redirect while
  // the menu is still loading on a fresh page load.
  useEffect(() => {
    if (!user) {
      navigate('/')
      setShowLogin(true)
    } else if (getCartCount() === 0) {
      navigate('/cart')
    }
  }, [user, cartItems, navigate, setShowLogin, getCartCount])

  const cartLines = food_list
    .filter((item) => cartItems[item._id] > 0)
    .map((item) => ({
      _id: item._id,
      name: item.name,
      price: item.price,
      quantity: cartItems[item._id],
    }))

  const onChange = (event) => {
    const { name, value } = event.target
    setAddress((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setPlacing(true)
    try {
      const res = await fetch(`${url}/api/order/place`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', token },
        body: JSON.stringify({
          items: cartLines,
          amount: totalAmount + deliveryFee,
          address,
        }),
      })
      const result = await res.json()

      if (result.success) {
        clearCart()
        navigate('/myorders')
      } else if (handleAuthFailure(result.message)) {
        navigate('/')
      } else {
        setError(result.message || 'Could not place order')
      }
    } catch {
      setError('Could not reach the server. Is the backend running?')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <form className='place-order' onSubmit={onSubmit}>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>

        <div className="field-group">
          <label>Full name</label>
          <div className="multi-fields">
            <input name="firstName" value={address.firstName} onChange={onChange} type='text' placeholder='First name' required />
            <input name="lastName" value={address.lastName} onChange={onChange} type='text' placeholder='Last name' required />
          </div>
        </div>

        <div className="field-group">
          <label>Email address</label>
          <input name="email" value={address.email} onChange={onChange} type="email" placeholder='you@example.com' required />
        </div>

        <div className="field-group">
          <label>Street address</label>
          <input name="street" value={address.street} onChange={onChange} type="text" placeholder='Street' required />
        </div>

        <div className="field-group">
          <label>City &amp; state</label>
          <div className="multi-fields">
            <input name="city" value={address.city} onChange={onChange} type='text' placeholder='City' required />
            <input name="state" value={address.state} onChange={onChange} type='text' placeholder='State' required />
          </div>
        </div>

        <div className="field-group">
          <label>Pin code &amp; country</label>
          <div className="multi-fields">
            <input name="zipcode" value={address.zipcode} onChange={onChange} type='text' placeholder='Pin code' required />
            <input name="country" value={address.country} onChange={onChange} type='text' placeholder='Country' required />
          </div>
        </div>

        <div className="field-group">
          <label>Phone</label>
          <input name="phone" value={address.phone} onChange={onChange} type='tel' placeholder='Phone number' required />
        </div>
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Order Summary</h2>

          <div className="order-items">
            {cartLines.map((line) => (
              <div className="order-item-row" key={line._id}>
                <span>{line.name} <span className="order-item-qty">× {line.quantity}</span></span>
                <span>${line.price * line.quantity}</span>
              </div>
            ))}
          </div>

          <hr />
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${totalAmount}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${deliveryFee}</p>
          </div>
          <hr />
          <div className="cart-total-details cart-total-grand">
            <b>Total</b>
            <b>${totalAmount + deliveryFee}</b>
          </div>

          {error && <p className="place-order-error">{error}</p>}

          <button type="submit" disabled={placing}>
            {placing ? 'PLACING ORDER…' : 'PLACE ORDER'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder

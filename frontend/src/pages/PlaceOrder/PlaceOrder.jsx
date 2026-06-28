import { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const totalAmount = getTotalCartAmount();
  const deliveryFee = totalAmount === 0 ? 0 : 2;

  const onSubmit = (event) => {
    event.preventDefault()
    // No payment backend yet — prevent the native page reload on submit.
  }

  return (
    <form className='place-order' onSubmit={onSubmit}>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-fields">
          <input type='text' placeholder='First Name' /><input type='text' placeholder='Last Name'/>
        </div>
        <input type="email" placeholder='Email'/><input type="text" placeholder='Street' />
        <div className="multi-fields">
          <input type='text' placeholder='City' /><input type='text' placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input type='text' placeholder='Pin code' /><input type='text' placeholder='Country'/>
        </div>
        <input type='text' placeholder='phone' />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>

          <div>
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
            <div className="cart-total-details">
              <b>Total</b>
              <b>${totalAmount + deliveryFee}</b>
            </div>
          </div>

          <button>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
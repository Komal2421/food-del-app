import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './List.css'

const List = () => {
  const { url, token } = useContext(AuthContext)
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(`${url}/api/food/list`)
        const result = await res.json()
        if (!active) return
        if (result.success) {
          setFoods(result.data)
        } else {
          setError(result.message || 'Failed to load items')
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
  }, [url])

  const removeFood = async (id) => {
    try {
      const res = await fetch(`${url}/api/food/remove`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', token },
        body: JSON.stringify({ id }),
      })
      const result = await res.json()
      if (result.success) {
        setFoods((prev) => prev.filter((f) => f._id !== id))
      } else {
        setError(result.message || 'Failed to remove item')
      }
    } catch {
      setError('Could not reach the server.')
    }
  }

  return (
    <div className="list">
      <h1 className="page-title">All items ({foods.length})</h1>

      {error && <p className="list-error">{error}</p>}

      {loading ? (
        <p className="list-empty">Loading…</p>
      ) : foods.length === 0 ? (
        <p className="list-empty">No items yet. Add one from the Add Item page.</p>
      ) : (
        <div className="list-table">
          <div className="list-row list-head">
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b>Remove</b>
          </div>

          {foods.map((food) => (
            <div className="list-row" key={food._id}>
              <img src={`${url}/images/${food.image}`} alt={food.name} />
              <p>{food.name}</p>
              <p>{food.category}</p>
              <p>${food.price}</p>
              <p
                className="list-remove"
                title="Remove"
                onClick={() => removeFood(food._id)}
              >
                ✕
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default List

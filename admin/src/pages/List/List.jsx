import { useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import './List.css'

const List = () => {
  const { url, token } = useContext(AuthContext)
  const navigate = useNavigate()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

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

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(foods.map((f) => f.category))).sort()],
    [foods]
  )

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return foods.filter((f) => {
      const matchesSearch = !q || f.name.toLowerCase().includes(q)
      const matchesCategory = category === 'All' || f.category === category
      return matchesSearch && matchesCategory
    })
  }, [foods, search, category])

  return (
    <div className="list">
      <h1 className="page-title">All items ({visible.length})</h1>

      {error && <p className="list-error">{error}</p>}

      <div className="list-controls">
        <input
          type="text"
          className="list-search"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="list-empty">Loading…</p>
      ) : foods.length === 0 ? (
        <p className="list-empty">No items yet. Add one from the Add Item page.</p>
      ) : visible.length === 0 ? (
        <p className="list-empty">No items match your search.</p>
      ) : (
        <div className="list-table">
          <div className="list-row list-head">
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b>Edit</b>
            <b>Remove</b>
          </div>

          {visible.map((food) => (
            <div className="list-row" key={food._id}>
              <img src={`${url}/images/${food.image}`} alt={food.name} />
              <p>{food.name}</p>
              <p>{food.category}</p>
              <p>${food.price}</p>
              <p
                className="list-edit"
                title="Edit"
                onClick={() => navigate(`/edit/${food._id}`)}
              >
                ✎
              </p>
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

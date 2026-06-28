import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import './Add.css'

const CATEGORIES = [
  'Salad',
  'Rolls',
  'Deserts',
  'Sandwich',
  'Cake',
  'Pure Veg',
  'Pasta',
  'Noodles',
]

const EMPTY = { name: '', description: '', price: '', category: 'Salad' }

const Add = () => {
  const { url, token } = useContext(AuthContext)
  const [data, setData] = useState(EMPTY)
  const [image, setImage] = useState(null)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })

    if (!image) {
      setStatus({ type: 'error', message: 'Please choose an image.' })
      return
    }

    setSubmitting(true)
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('price', Number(data.price))
    formData.append('category', data.category)
    formData.append('image', image)

    try {
      const res = await fetch(`${url}/api/food/add`, {
        method: 'POST',
        headers: { token },
        body: formData,
      })
      const result = await res.json()

      if (result.success) {
        setData(EMPTY)
        setImage(null)
        setStatus({ type: 'success', message: 'Item added ✅' })
      } else {
        setStatus({ type: 'error', message: result.message || 'Failed to add item' })
      }
    } catch {
      setStatus({ type: 'error', message: 'Could not reach the server.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="add">
      <h1 className="page-title">Add a new item</h1>

      <form className="add-form" onSubmit={onSubmit}>
        <div className="add-image">
          <p>Upload image</p>
          <label htmlFor="image" className="add-image-dropzone">
            {image ? (
              <img src={URL.createObjectURL(image)} alt="preview" />
            ) : (
              <span>＋ Click to upload</span>
            )}
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div className="add-field">
          <p>Product name</p>
          <input
            name="name"
            type="text"
            placeholder="e.g. Greek salad"
            value={data.name}
            onChange={onChange}
            required
          />
        </div>

        <div className="add-field">
          <p>Description</p>
          <textarea
            name="description"
            rows="4"
            placeholder="Write a short description"
            value={data.description}
            onChange={onChange}
            required
          />
        </div>

        <div className="add-row">
          <div className="add-field">
            <p>Category</p>
            <select name="category" value={data.category} onChange={onChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="add-field">
            <p>Price ($)</p>
            <input
              name="price"
              type="number"
              min="0"
              placeholder="20"
              value={data.price}
              onChange={onChange}
              required
            />
          </div>
        </div>

        {status.message && (
          <p className={`add-status add-status-${status.type}`}>{status.message}</p>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'ADD'}
        </button>
      </form>
    </div>
  )
}

export default Add

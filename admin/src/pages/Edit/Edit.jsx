import { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import '../Add/Add.css'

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

const Edit = () => {
  const { url, token } = useContext(AuthContext)
  const { id } = useParams()
  const navigate = useNavigate()

  const [data, setData] = useState(null)
  const [image, setImage] = useState(null) // new image (optional)
  const [currentImage, setCurrentImage] = useState('')
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [loadError, setLoadError] = useState('')

  // load the item from the list endpoint and prefill the form
  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(`${url}/api/food/list`)
        const result = await res.json()
        if (!active) return
        const food = result.success && result.data.find((f) => f._id === id)
        if (!food) {
          setLoadError('Item not found.')
          return
        }
        setData({
          name: food.name,
          description: food.description,
          price: food.price,
          category: food.category,
        })
        setCurrentImage(`${url}/images/${food.image}`)
      } catch {
        if (active) setLoadError('Could not reach the server.')
      }
    }
    load()
    return () => {
      active = false
    }
  }, [url, id])

  const onChange = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    setSubmitting(true)

    const formData = new FormData()
    formData.append('id', id)
    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('price', Number(data.price))
    formData.append('category', data.category)
    if (image) formData.append('image', image)

    try {
      const res = await fetch(`${url}/api/food/update`, {
        method: 'POST',
        headers: { token },
        body: formData,
      })
      const result = await res.json()
      if (result.success) {
        navigate('/list')
      } else {
        setStatus({ type: 'error', message: result.message || 'Failed to update' })
      }
    } catch {
      setStatus({ type: 'error', message: 'Could not reach the server.' })
    } finally {
      setSubmitting(false)
    }
  }

  if (loadError) return <div className="add"><p className="add-status-error">{loadError}</p></div>
  if (!data) return <div className="add"><p>Loading…</p></div>

  return (
    <div className="add">
      <h1 className="page-title">Edit item</h1>

      <form className="add-form" onSubmit={onSubmit}>
        <div className="add-image">
          <p>Image</p>
          <label htmlFor="image" className="add-image-dropzone">
            <img src={image ? URL.createObjectURL(image) : currentImage} alt="preview" />
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
          <p className="add-image-hint">Click the image to replace it (optional).</p>
        </div>

        <div className="add-field">
          <p>Product name</p>
          <input name="name" type="text" value={data.name} onChange={onChange} required />
        </div>

        <div className="add-field">
          <p>Description</p>
          <textarea name="description" rows="4" value={data.description} onChange={onChange} required />
        </div>

        <div className="add-row">
          <div className="add-field">
            <p>Category</p>
            <select name="category" value={data.category} onChange={onChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="add-field">
            <p>Price ($)</p>
            <input name="price" type="number" min="0" value={data.price} onChange={onChange} required />
          </div>
        </div>

        {status.message && (
          <p className={`add-status add-status-${status.type}`}>{status.message}</p>
        )}

        <div className="add-actions">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving…' : 'SAVE CHANGES'}
          </button>
          <button type="button" className="add-cancel" onClick={() => navigate('/list')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Edit

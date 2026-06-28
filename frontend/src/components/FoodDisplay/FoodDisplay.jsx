import { useContext, useState } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const PAGE_SIZE = 8

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext)
  const [page, setPage] = useState(1)
  const [prevCategory, setPrevCategory] = useState(category)

  const filtered = food_list.filter(
    (item) => category === 'ALL' || category === item.category
  )
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  // reset to the first page whenever the selected category changes
  // (adjust-state-during-render pattern — no effect needed)
  if (category !== prevCategory) {
    setPrevCategory(category)
    setPage(1)
  }

  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  return (
    <div className="food-display" id="food-display">
      <div className="food-display-header">
        <h2>{category === 'ALL' ? 'Top dishes near you' : category}</h2>
        <span className="food-display-count">
          {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="food-display-empty">No dishes in this category yet.</p>
      ) : (
        <>
          <div className="food-display-list">
            {visible.map((item) => (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="food-pagination">
              <button
                className="food-page-arrow"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                ‹
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  className={n === currentPage ? 'active' : ''}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}

              <button
                className="food-page-arrow"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default FoodDisplay

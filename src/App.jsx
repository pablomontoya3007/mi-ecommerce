import { useState, useEffect } from 'react'
import ProductCard from './components/ProductCard'
import CategoryFilter from './components/CategoryFilter'
import SearchBar from './components/SearchBar'

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchText, setSearchText] = useState('')
  const [onlyDiscount, setOnlyDiscount] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(() => {
        setError('Error al cargar los productos')
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
  }, [])

  let filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products

  if (searchText) {
    filteredProducts = filteredProducts.filter((p) =>
      p.title.toLowerCase().includes(searchText.toLowerCase())
    )
  }

  if (onlyDiscount) {
    filteredProducts = filteredProducts.filter((p) => p.discountPercentage > 0)
  }

  if (loading) return <p>Cargando productos...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>Mi Ecommerce</h1>
      <SearchBar value={searchText} onChange={setSearchText} />
      <label>
        <input
          type="checkbox"
          checked={onlyDiscount}
          onChange={(e) => setOnlyDiscount(e.target.checked)}
        />
        Solo productos con descuento
      </label>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default App
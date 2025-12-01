import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProducts, deleteProduct } from '../services/api'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await getProducts()
      // Handle different response structures
      let productsArray = []
      if (Array.isArray(data)) {
        productsArray = data
      } else if (data && Array.isArray(data.products)) {
        productsArray = data.products
      } else if (data && Array.isArray(data.data)) {
        productsArray = data.data
      } else if (data && data.result && Array.isArray(data.result)) {
        productsArray = data.result
      } else {
        console.warn('Unexpected API response structure:', data)
        productsArray = []
      }
      setProducts(productsArray)
      setError(null)
    } catch (err) {
      setError('Failed to load products. Please try again later.')
      console.error(err)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`)
  }

  const handleDeleteProduct = async (e, productId) => {
    e.stopPropagation() // Prevent card click event
    
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId)
        // Remove the product from the list
        setProducts(products.filter(product => product._id !== productId))
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.message || 'Unknown error'
        alert(`Failed to delete product: ${errorMessage}`)
        console.error('Delete error:', err)
        console.error('Error response:', err.response)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-base sm:text-xl">Loading products...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-red-500 text-base sm:text-xl text-center">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-8 text-center">
          Our Products
        </h1>
        
        {products.length === 0 ? (
          <div className="text-center text-gray-500 text-base sm:text-xl px-4">
            No products available
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                onClick={() => handleProductClick(product._id)}
                className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl active:scale-[0.98] transition-all duration-200 touch-manipulation relative"
              >
                {/* Delete Button */}
                <button
                  onClick={(e) => handleDeleteProduct(e, product._id)}
                  className="absolute top-2 right-2 z-10 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-full p-1.5 sm:p-2 shadow-lg transition-colors duration-200 touch-manipulation"
                  aria-label="Delete product"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <div className="w-full h-40 sm:h-48 bg-gray-200 flex items-center justify-center">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'
                      }}
                    />
                  ) : (
                    <span className="text-gray-400 text-sm sm:text-base">No Image</span>
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[3rem] sm:min-h-[3.5rem]">
                    {product.name}
                  </h3>
                  <p className="text-lg sm:text-xl font-bold text-blue-600">
                    RS{product.price || '0.00'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductsPage


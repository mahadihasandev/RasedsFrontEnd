import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProducts } from '../services/api'

function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const phoneNumber = '00966500101518'

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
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
      
      const foundProduct = productsArray.find((p) => p._id === id)
      
      if (foundProduct) {
        setProduct(foundProduct)
        setError(null)
      } else {
        setError('Product not found')
      }
    } catch (err) {
      setError('Failed to load product. Please try again later.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch (error) {
      return 'Invalid Date'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-base sm:text-xl">Loading product details...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-red-500 text-base sm:text-xl mb-4">{error || 'Product not found'}</div>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 active:bg-blue-800 text-sm sm:text-base touch-manipulation"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  const images = product.images || []
  const hasImages = images.length > 0

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        <button
          onClick={() => navigate('/')}
          className="mb-4 sm:mb-6 text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base active:text-blue-900 touch-manipulation"
        >
          ← Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6">
            {/* Image Section */}
            <div>
              {hasImages ? (
                <>
                  <div className="mb-3 sm:mb-4 bg-gray-200 rounded-lg flex items-center justify-center min-h-[16rem] sm:min-h-[20rem] md:min-h-[24rem]">
                    <img
                      src={images[selectedImageIndex]}
                      alt={product.name}
                      className="max-w-full max-h-[16rem] sm:max-h-[20rem] md:max-h-[24rem] object-contain rounded-lg"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'
                      }}
                    />
                  </div>
                  {images.length > 1 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 overflow-x-auto">
                      {images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`border-2 rounded-lg overflow-hidden active:scale-95 transition-transform touch-manipulation ${
                            selectedImageIndex === index
                              ? 'border-blue-600'
                              : 'border-gray-300'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${product.name} ${index + 1}`}
                            className="w-full h-16 sm:h-20 object-contain bg-gray-100"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/150?text=No+Image'
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-64 sm:h-80 md:h-96 flex items-center justify-center bg-gray-200 rounded-lg">
                  <span className="text-gray-400 text-base sm:text-xl">No Images Available</span>
                </div>
              )}
            </div>

            {/* Product Info Section */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4 break-words">
                  {product.name}
                </h1>
                
                <div className="mb-4 sm:mb-6">
                  <p className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                    RS{product.price || '0.00'}
                  </p>
                </div>

                <div className="mb-4 sm:mb-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">
                    Product Details
                  </h3>
                  <div className="space-y-2 text-sm sm:text-base text-gray-600">
                    <p className="break-all">
                      <span className="font-medium">Product ID:</span>{' '}
                      <span className="text-xs sm:text-sm">{product._id}</span>
                    </p>
                    <p>
                      <span className="font-medium">Created At:</span>{' '}
                      {formatDate(product.createdAt)}
                    </p>
                    {hasImages && (
                      <p>
                        <span className="font-medium">Images:</span> {images.length} image(s)
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Call Button */}
              <div className="mt-4 sm:mt-6">
                <button
                  onClick={handleCall}
                  className="w-full bg-green-600 hover:bg-green-700 
                  active:bg-green-800 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-lg transition-colors duration-200 flex items-center 
                  justify-center gap-2 text-base sm:text-lg touch-manipulation"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call {phoneNumber}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsPage


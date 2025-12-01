import axios from 'axios'

const API_BASE_URL = 'https://rased-backend.vercel.app'
// http://localhost:3000
// 
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getProducts = async () => {
  try {
    const response = await api.get('/')
    return response.data
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export const deleteProduct = async (productId) => {
  try {
    const response = await api.delete(`/products/${productId}`)
    return response.data
  } catch (error) {
    console.error('Error deleting product:', error)
    throw error
  }
}

export default api


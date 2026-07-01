import axios from 'axios'

const baseURL = (import.meta.env.VITE_API_BASE_URL || 'https://localhost:7170').replace(/\/$/, '')

const http = axios.create({
  baseURL: `${baseURL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ERR_NETWORK') {
      return Promise.reject(new Error('API lama xiriiri karo. Hubi in ASP.NET API-gu socdo iyo VITE_API_BASE_URL inuu sax yahay.'))
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'Unexpected API error'

    return Promise.reject(new Error(message))
  },
)

export default http

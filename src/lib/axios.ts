import Axios from 'axios'
import { setInterceptors } from './interceptors'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const API_KEY = import.meta.env.VITE_API_KEY

if (!API_BASE_URL && !API_KEY) {
  console.error('Environment variable REACT_APP_API_BASE_URL || REACT_APP_API_KEY not set.')
  throw new Error('API Base URL || API Key is not defined. Please check your .env file.')
}

export const api = Axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
  },
  timeout: 10000,
})

setInterceptors(api)

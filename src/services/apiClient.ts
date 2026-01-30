import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios'
import { ApiResponse } from '@/types'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor to handle common errors
    this.client.interceptors.response.use(
      (response: AxiosResponse<ApiResponse<any>>) => {
        // Return the data directly if it's a successful API response
        if (response.data.success) {
          return { ...response, data: response.data.data }
        }
        return response
      },
      async (error: AxiosError<ApiResponse<any>>) => {
        const originalRequest = error.config

        // Handle 401 errors (unauthorized)
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const refreshToken = localStorage.getItem('refreshToken')
            if (refreshToken) {
              const response = await this.client.post('/auth/refresh', {
                refreshToken
              })
              
              const { token } = response.data
              localStorage.setItem('token', token)
              
              // Retry the original request with new token
              originalRequest.headers.Authorization = `Bearer ${token}`
              return this.client(originalRequest)
            }
          } catch (refreshError) {
            // Refresh failed, redirect to login
            localStorage.removeItem('token')
            localStorage.removeItem('refreshToken')
            window.location.href = '/login'
            return Promise.reject(refreshError)
          }
        }

        // Handle other errors
        const errorMessage = error.response?.data?.error?.message || error.message || 'An error occurred'
        return Promise.reject(new Error(errorMessage))
      }
    )
  }

  async get<T>(url: string, config = {}) {
    return this.client.get<T>(url, config)
  }

  async post<T>(url: string, data = {}, config = {}) {
    return this.client.post<T>(url, data, config)
  }

  async put<T>(url: string, data = {}, config = {}) {
    return this.client.put<T>(url, data, config)
  }

  async patch<T>(url: string, data = {}, config = {}) {
    return this.client.patch<T>(url, data, config)
  }

  async delete<T>(url: string, config = {}) {
    return this.client.delete<T>(url, config)
  }
}

export const apiClient = new ApiClient()

// Add axios instance type extension for retry flag
declare module 'axios' {
  interface AxiosRequestConfig {
    _retry?: boolean
  }
}
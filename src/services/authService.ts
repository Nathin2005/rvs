import { LoginCredentials, AuthResponse, User } from '@/types'
import { apiClient } from './apiClient'
import { mockAuthService } from './mockAuthService'

// Use mock service in development when no backend is available
const USE_MOCK = import.meta.env.DEV && !import.meta.env.VITE_USE_REAL_API

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (USE_MOCK) {
      return mockAuthService.login(credentials)
    }
    
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials)
    return response.data
  }

  async logout(): Promise<void> {
    if (USE_MOCK) {
      return mockAuthService.logout()
    }
    
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      // Continue with logout even if API call fails
      console.error('Logout API call failed:', error)
    }
  }

  async getCurrentUser(): Promise<User> {
    if (USE_MOCK) {
      return mockAuthService.getCurrentUser()
    }
    
    const response = await apiClient.get<User>('/auth/me')
    return response.data
  }

  async refreshToken(): Promise<AuthResponse> {
    if (USE_MOCK) {
      return mockAuthService.refreshToken()
    }
    
    const refreshToken = localStorage.getItem('refreshToken')
    const response = await apiClient.post<AuthResponse>('/auth/refresh', {
      refreshToken
    })
    return response.data
  }

  async forgotPassword(email: string): Promise<void> {
    if (USE_MOCK) {
      return mockAuthService.forgotPassword(email)
    }
    
    await apiClient.post('/auth/forgot-password', { email })
  }

  async resetPassword(token: string, password: string): Promise<void> {
    if (USE_MOCK) {
      return mockAuthService.resetPassword(token, password)
    }
    
    await apiClient.post('/auth/reset-password', { token, password })
  }

  async verifyOTP(collegeId: string, otp: string): Promise<void> {
    if (USE_MOCK) {
      return mockAuthService.verifyOTP(collegeId, otp)
    }
    
    await apiClient.post('/auth/verify-otp', { collegeId, otp })
  }
}

export const authService = new AuthService()
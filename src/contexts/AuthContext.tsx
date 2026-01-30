import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { User, LoginCredentials, AuthResponse } from '@/types'
import { authService } from '@/services/authService'
import { firebaseAuthService } from '@/services/firebaseAuthService'
import { isFirebaseConfigured } from '@/config/firebase'

// Check if Firebase should be used
const USE_FIREBASE = isFirebaseConfigured() && 
                   import.meta.env.VITE_ENABLE_FIREBASE === 'true' && 
                   import.meta.env.VITE_USE_MOCK_AUTH !== 'true'

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: AuthResponse }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOADING'; payload: boolean }

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isLoading: true,
  isAuthenticated: false,
}

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true }
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('refreshToken', action.payload.refreshToken)
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isLoading: false,
        isAuthenticated: true,
      }
    case 'LOGIN_FAILURE':
      return { ...state, isLoading: false, isAuthenticated: false }
    case 'LOGOUT':
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      return {
        ...state,
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    default:
      return state
  }
}

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  loginWithGoogle?: () => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    const initializeAuth = async () => {
      if (USE_FIREBASE) {
        // Use Firebase auth state listener
        const unsubscribe = firebaseAuthService.onAuthStateChange((user) => {
          if (user) {
            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: { user, token: '', refreshToken: '' }
            })
          } else {
            dispatch({ type: 'SET_LOADING', payload: false })
          }
        })

        return unsubscribe
      } else {
        // Use existing token-based auth
        const token = localStorage.getItem('token')
        if (token) {
          try {
            const user = await authService.getCurrentUser()
            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: { user, token, refreshToken: localStorage.getItem('refreshToken') || '' }
            })
          } catch (error) {
            dispatch({ type: 'LOGOUT' })
          }
        } else {
          dispatch({ type: 'SET_LOADING', payload: false })
        }
      }
    }

    initializeAuth()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    dispatch({ type: 'LOGIN_START' })
    try {
      const service = USE_FIREBASE ? firebaseAuthService : authService
      const response = await service.login(credentials)
      dispatch({ type: 'LOGIN_SUCCESS', payload: response })
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' })
      throw error
    }
  }

  const loginWithGoogle = async () => {
    if (!USE_FIREBASE) {
      throw new Error('Google login is only available with Firebase')
    }
    
    dispatch({ type: 'LOGIN_START' })
    try {
      const response = await firebaseAuthService.loginWithGoogle()
      dispatch({ type: 'LOGIN_SUCCESS', payload: response })
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' })
      throw error
    }
  }

  const logout = () => {
    const service = USE_FIREBASE ? firebaseAuthService : authService
    service.logout()
    dispatch({ type: 'LOGOUT' })
  }

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    ...(USE_FIREBASE && { loginWithGoogle })
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
import React, { useState, useEffect } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { LoginCredentials, UserRole } from '@/types'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { GraduationCap, BookOpen, Users, Award } from 'lucide-react'

export const LoginPage: React.FC = () => {
  const { login, loginWithGoogle, isAuthenticated, isLoading } = useAuth()
  const [credentials, setCredentials] = useState<LoginCredentials>({
    collegeId: '',
    password: '',
    role: 'student'
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)

  // Show development credentials in dev mode
  const isDev = import.meta.env.DEV && !import.meta.env.VITE_USE_REAL_API

  useEffect(() => {
    // Animate form entrance
    const timer = setTimeout(() => setShowForm(true), 300)
    return () => clearTimeout(timer)
  }, [])

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(credentials)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setCredentials(prev => ({ ...prev, [name]: value }))
  }

  const handleGoogleSignIn = async () => {
    if (!loginWithGoogle) {
      setError('Google Sign-In is not available')
      return
    }

    setError('')
    setIsSubmitting(true)

    try {
      await loginWithGoogle()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google Sign-In failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const fillMockCredentials = (role: UserRole) => {
    const mockCreds = {
      student: { collegeId: 'STU001', password: 'password123' },
      faculty: { collegeId: 'FAC001', password: 'faculty123' },
      admin: { collegeId: 'ADM001', password: 'admin123' }
    }
    
    setCredentials({
      collegeId: mockCreds[role].collegeId,
      password: mockCreds[role].password,
      role
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="animate-pulse">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GraduationCap className="absolute top-20 left-20 w-8 h-8 text-blue-300 animate-float" />
        <BookOpen className="absolute top-32 right-32 w-6 h-6 text-purple-300 animate-float animation-delay-1000" />
        <Users className="absolute bottom-32 left-32 w-7 h-7 text-pink-300 animate-float animation-delay-2000" />
        <Award className="absolute bottom-20 right-20 w-6 h-6 text-indigo-300 animate-float animation-delay-3000" />
      </div>

      <div className={`max-w-md w-full space-y-8 relative z-10 transform transition-all duration-1000 ${showForm ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 transform hover:scale-110 transition-transform duration-300 shadow-lg">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            College Student Portal
          </h2>
          <p className="mt-3 text-gray-600 animate-fade-in-up animation-delay-500">
            Sign in to your account
          </p>
        </div>

        {/* Development Mode Notice */}
        {isDev && (
          <div className={`bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 shadow-sm transform transition-all duration-700 animation-delay-700 ${showForm ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            <h3 className="text-sm font-semibold text-blue-800 mb-3 flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
              Development Mode - Mock Credentials
            </h3>
            <div className="space-y-2 text-xs text-blue-700">
              {[
                { role: 'student', id: 'STU001', pass: 'password123', label: 'Student' },
                { role: 'faculty', id: 'FAC001', pass: 'faculty123', label: 'Faculty' },
                { role: 'admin', id: 'ADM001', pass: 'admin123', label: 'Admin' }
              ].map((cred, index) => (
                <div key={cred.role} className={`flex justify-between items-center p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-all duration-300 transform hover:scale-105 animation-delay-${800 + index * 100}`}>
                  <span className="font-medium">{cred.label}: {cred.id} / {cred.pass}</span>
                  <button
                    type="button"
                    onClick={() => fillMockCredentials(cred.role as UserRole)}
                    className="text-blue-600 hover:text-blue-800 font-semibold hover:underline transition-colors duration-200"
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Login Form */}
        <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20 transform transition-all duration-700 animation-delay-1000 ${showForm ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="group">
                <label htmlFor="collegeId" className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200 group-focus-within:text-blue-600">
                  College ID
                </label>
                <input
                  id="collegeId"
                  name="collegeId"
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white group-hover:shadow-md"
                  placeholder="Enter your College ID"
                  value={credentials.collegeId}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="group">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200 group-focus-within:text-blue-600">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white group-hover:shadow-md"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="group">
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200 group-focus-within:text-blue-600">
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white group-hover:shadow-md"
                  value={credentials.role}
                  onChange={handleInputChange}
                >
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 animate-shake">
                <div className="text-sm text-red-700 flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                  {error}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <LoadingSpinner size="sm" className="mr-2" />
                  <span className="animate-pulse">Signing in...</span>
                </div>
              ) : (
                <span className="flex items-center justify-center">
                  Sign in
                  <div className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1">→</div>
                </span>
              )}
            </button>

            {/* Google Sign-In Button */}
            {loginWithGoogle && (
              <>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSubmitting}
                  className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-semibold text-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign in with Google
                </button>
              </>
            )}

            <div className="text-center space-y-2">
              <a
                href="#"
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200 hover:underline block"
              >
                Forgot your password?
              </a>
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="text-blue-600 hover:text-blue-800 transition-colors duration-200 hover:underline font-semibold"
                >
                  Sign up here
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className={`text-center text-sm text-gray-500 transform transition-all duration-700 animation-delay-1200 ${showForm ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
          <p>© 2024 College Student Portal. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { AttendancePage } from './pages/attendance/AttendancePage'
import { MarkAttendancePage } from './pages/attendance/MarkAttendancePage'
import { FeesPage } from './pages/fees/FeesPage'
import { MarksPage } from './pages/marks/MarksPage'
import { EnterMarksPage } from './pages/marks/EnterMarksPage'
import { ResultsPage } from './pages/results/ResultsPage'
import { ProfilePage } from './pages/profile/ProfilePage'
import { Layout } from '@/components/layout/Layout'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
})

// Placeholder component for routes that don't have specific pages yet
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
    <div className="text-center p-8 glass-strong rounded-3xl max-w-md">
      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-glow">
        <span className="text-3xl">🚧</span>
      </div>
      <h1 className="text-3xl font-bold gradient-text-blue mb-4">{title}</h1>
      <p className="text-gray-600 mb-6">This page is under development and will be available soon.</p>
      <button 
        onClick={() => window.history.back()}
        className="btn-primary px-6 py-3 hover:scale-105 transition-all duration-300"
      >
        Go Back
      </button>
    </div>
  </div>
)

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected Routes - Common for all users */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <DashboardPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/attendance"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AttendancePage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/fees"
              element={
                <ProtectedRoute>
                  <Layout>
                    <FeesPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/marks"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MarksPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ResultsPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ProfilePage />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Faculty-specific routes */}
            <Route
              path="/attendance/mark"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MarkAttendancePage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/marks/entry"
              element={
                <ProtectedRoute>
                  <Layout>
                    <EnterMarksPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Students Management" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Reports" />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin-specific routes */}
            <Route
              path="/faculty"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Faculty Management" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/fees/manage"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Fees Management" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/results/manage"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Results Management" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <PlaceholderPage title="Settings" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Default redirect */}
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            {/* Catch-all route for 404 */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-50">
                  <div className="text-center p-8 glass-strong rounded-3xl max-w-md">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-glow">
                      <span className="text-3xl">❌</span>
                    </div>
                    <h1 className="text-3xl font-bold text-red-600 mb-4">Page Not Found</h1>
                    <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
                    <button 
                      onClick={() => window.location.href = '/dashboard'}
                      className="btn-primary px-6 py-3 hover:scale-105 transition-all duration-300"
                    >
                      Go to Dashboard
                    </button>
                  </div>
                </div>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
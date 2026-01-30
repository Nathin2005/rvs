import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large floating orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/3 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        
        {/* Medium floating elements */}
        <div className="absolute top-20 right-1/4 w-32 h-32 bg-gradient-to-br from-cyan-300/30 to-blue-300/30 rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full animate-float animation-delay-3000"></div>
        <div className="absolute top-1/2 left-20 w-20 h-20 bg-gradient-to-br from-indigo-300/30 to-purple-300/30 rounded-full animate-float animation-delay-5000"></div>
        
        {/* Small particles */}
        <div className="absolute top-1/4 right-1/2 w-4 h-4 bg-blue-400/40 rounded-full animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-purple-400/40 rounded-full animate-pulse-slow animation-delay-4000"></div>
        <div className="absolute top-3/4 right-1/5 w-2 h-2 bg-indigo-400/40 rounded-full animate-pulse-slow animation-delay-1000"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-16 left-1/4 w-16 h-16 border border-blue-300/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-20 right-1/4 w-12 h-12 border border-purple-300/20 rotate-12 animate-spin-reverse"></div>
        
        {/* Gradient lines */}
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-blue-200/30 to-transparent animate-pulse-slow"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-200/30 to-transparent animate-pulse-slow animation-delay-3000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Sidebar />
        <div className="lg:pl-64">
          <Header />
          <main className="py-6 relative">
            {/* Page-specific background overlay */}
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
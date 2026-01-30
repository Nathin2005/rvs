import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Bell, LogOut, Menu } from 'lucide-react'

export const Header: React.FC = () => {
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  // Generate a consistent avatar based on user's name
  const getAvatarUrl = (name: string) => {
    // Using a placeholder service that generates avatars based on initials
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=128&background=3b82f6&color=ffffff&bold=true&format=svg`
  }

  const getUserDisplayInfo = () => {
    if (!user?.profile) return { name: 'User', identifier: '' }
    
    const profile = user.profile as any
    const name = `${profile.firstName} ${profile.lastName}`
    const identifier = user.role === 'student' 
      ? profile.rollNumber 
      : profile.employeeId
    
    return { name, identifier }
  }

  const { name: userName, identifier } = getUserDisplayInfo()

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button type="button" className="-m-2.5 p-2.5 text-gray-700 lg:hidden">
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1"></div>
        
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          {/* Notifications */}
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 relative"
          >
            <span className="sr-only">View notifications</span>
            <Bell className="h-6 w-6" aria-hidden="true" />
            {/* Notification badge */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">2</span>
            </div>
          </button>

          {/* Separator */}
          <div
            className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200"
            aria-hidden="true"
          />

          {/* Profile section */}
          <div className="flex items-center gap-x-4">
            {/* Student Avatar */}
            <div className="flex items-center gap-x-3">
              <div className="relative">
                <img
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-lg hover:ring-blue-500 transition-all duration-300 transform hover:scale-110"
                  src={getAvatarUrl(userName)}
                  alt={`${userName} avatar`}
                />
                {/* Online status indicator */}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              
              <div className="hidden lg:flex lg:items-center lg:gap-x-2">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {user?.role} • {identifier}
                  </p>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg transition-all duration-200"
              title="Logout"
            >
              <span className="sr-only">Logout</span>
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
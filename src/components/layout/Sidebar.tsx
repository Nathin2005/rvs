import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Home, 
  Calendar, 
  CreditCard, 
  FileText, 
  Trophy, 
  User, 
  Users, 
  BarChart3,
  Settings,
  GraduationCap 
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = {
  student: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Attendance', href: '/attendance', icon: Calendar },
    { name: 'Fees', href: '/fees', icon: CreditCard },
    { name: 'Marks', href: '/marks', icon: FileText },
    { name: 'Results', href: '/results', icon: Trophy },
    { name: 'Profile', href: '/profile', icon: User },
  ],
  faculty: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Mark Attendance', href: '/attendance/mark', icon: Calendar },
    { name: 'Enter Marks', href: '/marks/entry', icon: FileText },
    { name: 'Students', href: '/students', icon: Users },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Profile', href: '/profile', icon: User },
  ],
  admin: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Students', href: '/students', icon: Users },
    { name: 'Faculty', href: '/faculty', icon: Users },
    { name: 'Fees Management', href: '/fees/manage', icon: CreditCard },
    { name: 'Results', href: '/results/manage', icon: Trophy },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ],
}

export const Sidebar: React.FC = () => {
  const { user } = useAuth()
  
  if (!user) return null

  const userNavigation = navigation[user.role] || []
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

  // Generate a consistent avatar based on user's name
  const getAvatarUrl = (name: string) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=128&background=3b82f6&color=ffffff&bold=true&format=svg`
  }

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
      <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200 shadow-lg">
        {/* Logo Section */}
        <div className="flex flex-shrink-0 items-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">
              Student Portal
            </h1>
          </div>
        </div>
        
        <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
          {/* Navigation */}
          <nav className="mt-2 flex-1 space-y-1 px-3">
            {userNavigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  clsx(
                    'group flex items-center px-3 py-2 text-sm font-medium rounded-xl transition-all duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:scale-105'
                  )
                }
              >
                <item.icon
                  className="mr-3 h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
        
        {/* Profile Section */}
        <div className="flex flex-shrink-0 border-t border-gray-200 p-4 bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="flex items-center w-full">
            <div className="flex-shrink-0 relative">
              <img
                className="h-12 w-12 rounded-xl object-cover ring-2 ring-blue-200 shadow-lg hover:ring-blue-400 transition-all duration-300 transform hover:scale-110"
                src={getAvatarUrl(userName)}
                alt={`${userName} avatar`}
              />
              {/* Online status indicator */}
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {userName}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user.role}
              </p>
              <p className="text-xs text-blue-600 font-medium">
                {identifier}
              </p>
            </div>
            <div className="ml-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
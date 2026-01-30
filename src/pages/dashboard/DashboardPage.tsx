import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { TrendingUp, Calendar, CreditCard, Award, Bell, Users, BookOpen, Star, Zap, Target } from 'lucide-react'

export const DashboardPage: React.FC = () => {
  const { user } = useAuth()
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const stats = [
    { 
      title: 'Attendance', 
      value: '85%', 
      subtitle: 'Current semester',
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    { 
      title: 'Fee Status', 
      value: 'Paid', 
      subtitle: 'All fees current',
      icon: CreditCard,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    { 
      title: 'Latest Results', 
      value: 'A', 
      subtitle: 'Mid-term average',
      icon: Award,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ]

  const alerts = [
    {
      id: 1,
      type: 'info',
      title: 'New results published',
      message: 'Mid-term examination results are now available',
      time: '2 hours ago',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-900'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Fee payment reminder',
      message: 'Next semester fees due in 15 days',
      time: '1 day ago',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-900'
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large morphing blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 rounded-full animate-blob animation-delay-2000 filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full animate-morphing animation-delay-4000 filter blur-2xl"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 right-1/4 w-32 h-32 border-2 border-blue-300/40 rounded-2xl rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 border-2 border-purple-300/40 rounded-full animate-bounce-gentle animation-delay-3000"></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-gradient-to-br from-yellow-400/30 to-orange-400/30 rounded-lg rotate-12 animate-float animation-delay-1000"></div>
        
        {/* Particle system */}
        <div className="absolute top-1/4 left-1/5 w-4 h-4 bg-blue-400/60 rounded-full animate-particle-float animation-delay-2000"></div>
        <div className="absolute bottom-1/4 right-1/5 w-3 h-3 bg-purple-400/60 rounded-full animate-particle-float animation-delay-4000"></div>
        <div className="absolute top-3/4 left-1/3 w-2 h-2 bg-emerald-400/60 rounded-full animate-particle-float animation-delay-1500"></div>
        <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-pink-400/60 rounded-full animate-particle-float animation-delay-3500"></div>
        
        {/* Gradient lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-300/30 to-transparent animate-pulse-slow"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-purple-300/30 to-transparent animate-pulse-slow animation-delay-2000"></div>
      </div>

      <div className="relative z-10 space-y-8 p-6">
        {/* Enhanced Header Section */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative overflow-hidden glass-strong rounded-3xl p-8 text-white bg-animated-gradient-blue hover-lift">
            {/* Floating elements inside header */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-4 right-8 w-20 h-20 bg-white/10 rounded-full animate-float animation-delay-1000"></div>
              <div className="absolute bottom-6 left-12 w-16 h-16 bg-white/5 rounded-full animate-bounce-gentle animation-delay-2000"></div>
              <div className="absolute top-1/2 right-1/4 w-12 h-12 border border-white/20 rounded-lg rotate-45 animate-spin-slow"></div>
              
              {/* Sparkle effects */}
              <div className="absolute top-8 left-1/3 w-2 h-2 bg-white/80 rounded-full animate-pulse-slow animation-delay-500"></div>
              <div className="absolute bottom-12 right-1/3 w-1 h-1 bg-white/60 rounded-full animate-pulse-slow animation-delay-1500"></div>
              <div className="absolute top-16 right-12 w-1.5 h-1.5 bg-white/70 rounded-full animate-pulse-slow animation-delay-3000"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center backdrop-blur-sm animate-glow">
                    <Users className="w-10 h-10 text-white animate-bounce-gentle" />
                  </div>
                  {/* Floating ring around avatar */}
                  <div className="absolute inset-0 w-20 h-20 border-2 border-white/30 rounded-3xl animate-spin-slow"></div>
                </div>
                <div className="animate-slide-in-right animation-delay-300">
                  <h1 className="text-4xl font-bold mb-2 animate-fade-in-up">
                    Welcome back, <span className="gradient-text">{user?.profile.firstName}</span>! 
                    <span className="inline-block animate-wave animation-delay-1000">👋</span>
                  </h1>
                  <p className="text-blue-100 text-xl animate-fade-in-up animation-delay-500">
                    Here's what's happening with your account today
                  </p>
                </div>
              </div>
              
              {/* Achievement badges */}
              <div className="flex space-x-4 animate-slide-in-left animation-delay-700">
                <div className="glass px-4 py-2 rounded-full flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                  <Star className="w-4 h-4 text-yellow-300 animate-pulse-slow" />
                  <span className="text-sm font-medium">Top Performer</span>
                </div>
                <div className="glass px-4 py-2 rounded-full flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                  <Zap className="w-4 h-4 text-green-300 animate-pulse-slow animation-delay-500" />
                  <span className="text-sm font-medium">85% Attendance</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className={`transform transition-all duration-700 hover:scale-110 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ animationDelay: `${300 + index * 200}ms` }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative glass-strong rounded-3xl p-8 hover-lift group overflow-hidden">
                {/* Card background animation */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating particles inside card */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className={`absolute top-4 right-4 w-3 h-3 ${stat.textColor.replace('text-', 'bg-').replace('-600', '-400/60')} rounded-full animate-particle-float animation-delay-${index * 1000}`}></div>
                  <div className={`absolute bottom-6 left-6 w-2 h-2 ${stat.textColor.replace('text-', 'bg-').replace('-600', '-300/40')} rounded-full animate-particle-float animation-delay-${index * 1000 + 2000}`}></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-125 transition-all duration-500 animate-glow`}>
                      <stat.icon className={`w-8 h-8 ${stat.textColor} group-hover:animate-bounce-gentle`} />
                    </div>
                    <div className="text-right">
                      <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent animate-scale-in animation-delay-${300 + index * 200}`}>
                        {stat.value}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                    {stat.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-500 transition-colors duration-300">
                    {stat.subtitle}
                  </p>
                  
                  {/* Enhanced progress bar for attendance */}
                  {stat.title === 'Attendance' && (
                    <div className="mt-6">
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-2000 ease-out relative overflow-hidden"
                          style={{ width: isVisible ? '85%' : '0%' }}
                        >
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-gradient-shift"></div>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>0%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Hover effect indicator */}
                  {hoveredCard === index && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-gradient-shift"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Quick Actions */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '900ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full -translate-y-16 translate-x-16 animate-morphing"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center animate-slide-in-left">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                  <TrendingUp className="w-6 h-6 text-white animate-bounce-gentle" />
                </div>
                <span className="gradient-text-blue">Quick Actions</span>
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: 'View Attendance', icon: Calendar, color: 'blue', gradient: 'from-blue-500 to-cyan-500' },
                  { name: 'Pay Fees', icon: CreditCard, color: 'green', gradient: 'from-green-500 to-emerald-500' },
                  { name: 'Check Results', icon: Award, color: 'purple', gradient: 'from-purple-500 to-pink-500' },
                  { name: 'Update Profile', icon: Users, color: 'indigo', gradient: 'from-indigo-500 to-blue-500' }
                ].map((action, index) => (
                  <button
                    key={action.name}
                    className={`relative p-6 rounded-2xl glass hover:glass-strong transition-all duration-500 group hover:scale-110 hover:shadow-2xl animate-fade-in-up animation-delay-${1000 + index * 100} overflow-hidden`}
                  >
                    {/* Button background animation */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    
                    {/* Floating particles */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-white/40 rounded-full animate-particle-float animation-delay-2000"></div>
                    
                    <div className="relative z-10">
                      <div className={`w-14 h-14 bg-gradient-to-br ${action.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-125 transition-all duration-500 animate-glow`}>
                        <action.icon className="w-7 h-7 text-white group-hover:animate-bounce-gentle" />
                      </div>
                      <p className="text-sm font-bold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                        {action.name}
                      </p>
                    </div>
                    
                    {/* Ripple effect on hover */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${action.gradient} opacity-20 animate-ripple`}></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Recent Alerts */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1100ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-orange-400/10 to-yellow-400/10 rounded-full -translate-y-20 -translate-x-20 animate-blob animation-delay-3000"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center animate-slide-in-left">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                  <Bell className="w-6 h-6 text-white animate-bounce-gentle" />
                </div>
                <span className="gradient-text-blue">Recent Alerts</span>
              </h3>
              
              <div className="space-y-6">
                {alerts.map((alert, index) => (
                  <div
                    key={alert.id}
                    className={`relative flex items-start p-6 glass hover:glass-strong rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:scale-105 animate-slide-in-left animation-delay-${1200 + index * 200} group overflow-hidden`}
                  >
                    {/* Alert background animation */}
                    <div className={`absolute inset-0 ${alert.bgColor} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-2xl`}></div>
                    
                    {/* Floating indicator */}
                    <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full animate-pulse-slow"></div>
                    
                    <div className="relative z-10 flex items-start w-full">
                      <div className="flex-shrink-0 mr-6">
                        <div className={`w-14 h-14 bg-gradient-to-br ${alert.type === 'info' ? 'from-blue-500 to-cyan-500' : 'from-yellow-500 to-orange-500'} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 animate-glow`}>
                          <Bell className="w-6 h-6 text-white group-hover:animate-bounce-gentle" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-lg font-bold text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                          {alert.title}
                        </p>
                        <p className="text-gray-700 mt-2 group-hover:text-gray-600 transition-colors duration-300">
                          {alert.message}
                        </p>
                        <p className="text-sm text-gray-500 mt-3 flex items-center">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse-slow"></div>
                          {alert.time}
                        </p>
                      </div>
                      
                      <button className="flex-shrink-0 ml-6 w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                        <span className="text-lg">×</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Academic Progress */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1300ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-36 h-36 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full -translate-y-18 -translate-x-18 animate-morphing animation-delay-2000"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center animate-slide-in-left">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                  <BookOpen className="w-6 h-6 text-white animate-bounce-gentle" />
                </div>
                <span className="gradient-text-blue">Academic Progress</span>
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Progress Bars Section */}
                <div className="lg:col-span-2 space-y-8">
                  {[
                    { label: 'Overall CGPA', value: '8.5/10', percentage: 85, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-100' },
                    { label: 'Credits Completed', value: '120/160', percentage: 75, color: 'from-green-500 to-green-600', bgColor: 'bg-green-100' },
                    { label: 'Assignments Submitted', value: '28/30', percentage: 93, color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-100' }
                  ].map((item, index) => (
                    <div key={item.label} className={`animate-fade-in-up animation-delay-${1400 + index * 200} interactive-card p-6 rounded-2xl glass hover:glass-strong transition-all duration-500`}>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold text-gray-800">{item.label}</span>
                        <span className={`text-lg font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                          {item.value}
                        </span>
                      </div>
                      <div className="relative">
                        <div className={`w-full ${item.bgColor} rounded-full h-4 overflow-hidden`}>
                          <div 
                            className={`bg-gradient-to-r ${item.color} h-4 rounded-full transition-all duration-2000 ease-out relative overflow-hidden`}
                            style={{ width: isVisible ? `${item.percentage}%` : '0%' }}
                          >
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-gradient-shift"></div>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>0%</span>
                          <span>100%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Circular Progress Section */}
                <div className="flex flex-col items-center justify-center animate-scale-in animation-delay-1800">
                  <div className="relative w-48 h-48 mb-6">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>
                    {/* Progress ring */}
                    <div 
                      className="absolute inset-0 rounded-full border-8 border-gradient-to-r from-blue-500 to-purple-600 transition-all duration-2000 ease-out"
                      style={{ 
                        background: `conic-gradient(from 0deg, #3b82f6 0%, #8b5cf6 ${isVisible ? '75' : '0'}%, #e5e7eb ${isVisible ? '75' : '0'}% 100%)`,
                        borderRadius: '50%',
                        mask: 'radial-gradient(circle, transparent 60px, black 60px)',
                        WebkitMask: 'radial-gradient(circle, transparent 60px, black 60px)'
                      }}
                    ></div>
                    {/* Center content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-4xl font-bold text-gray-900 animate-scale-in animation-delay-2000">75%</div>
                      <div className="text-sm text-gray-600 animate-fade-in-up animation-delay-2200">Course Completion</div>
                    </div>
                    {/* Floating indicators */}
                    <div className="absolute top-4 right-4 w-4 h-4 bg-blue-400 rounded-full animate-pulse-slow animation-delay-2000"></div>
                    <div className="absolute bottom-4 left-4 w-3 h-3 bg-purple-400 rounded-full animate-pulse-slow animation-delay-3000"></div>
                  </div>
                  
                  {/* Achievement badges */}
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-center space-x-2 glass px-4 py-2 rounded-full hover:scale-105 transition-transform duration-300">
                      <Target className="w-4 h-4 text-green-500 animate-pulse-slow" />
                      <span className="text-sm font-medium text-gray-700">On Track</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 glass px-4 py-2 rounded-full hover:scale-105 transition-transform duration-300">
                      <Star className="w-4 h-4 text-yellow-500 animate-pulse-slow animation-delay-1000" />
                      <span className="text-sm font-medium text-gray-700">Dean's List</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
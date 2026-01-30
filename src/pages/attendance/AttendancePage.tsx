import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, TrendingUp, Users, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'

export const AttendancePage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const attendanceStats = [
    {
      title: 'Overall Attendance',
      value: '85%',
      subtitle: 'Current semester',
      icon: TrendingUp,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Classes Attended',
      value: '42',
      subtitle: 'Out of 50 classes',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Classes Missed',
      value: '8',
      subtitle: 'Improvement needed',
      icon: XCircle,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    }
  ]

  const subjectAttendance = [
    {
      subject: 'Data Structures',
      attended: 18,
      total: 20,
      percentage: 90,
      status: 'Good',
      statusColor: 'green'
    },
    {
      subject: 'Algorithms',
      attended: 15,
      total: 18,
      percentage: 83,
      status: 'Average',
      statusColor: 'yellow'
    },
    {
      subject: 'Database Systems',
      attended: 9,
      total: 12,
      percentage: 75,
      status: 'Low',
      statusColor: 'red'
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Good':
        return <CheckCircle className="w-4 h-4" />
      case 'Average':
        return <AlertTriangle className="w-4 h-4" />
      case 'Low':
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse-slow"></div>
            <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full animate-blob"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Attendance Tracker</h1>
                <p className="text-indigo-100 text-lg">View your attendance records and statistics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {attendanceStats.map((stat, index) => (
          <div
            key={stat.title}
            className={`transform transition-all duration-700 hover:scale-105 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ animationDelay: `${300 + index * 200}ms` }}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{stat.title}</h3>
              <p className="text-sm text-gray-500">{stat.subtitle}</p>
              
              {/* Progress bar for overall attendance */}
              {stat.title === 'Overall Attendance' && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1500 ease-out"
                      style={{ width: isVisible ? '85%' : '0%' }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Attendance Trend Chart */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '900ms' }}>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
            Monthly Attendance Trend
          </h3>
          <div className="grid grid-cols-6 gap-4 mb-4">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => {
              const heights = [85, 92, 78, 88, 95, 85]
              return (
                <div key={month} className="text-center">
                  <div className="h-32 bg-gray-100 rounded-lg mb-2 flex items-end justify-center overflow-hidden">
                    <div 
                      className="bg-gradient-to-t from-blue-500 to-blue-400 w-full rounded-lg transition-all duration-1000 ease-out flex items-end justify-center"
                      style={{ 
                        height: isVisible ? `${heights[index]}%` : '0%',
                        transitionDelay: `${1000 + index * 100}ms`
                      }}
                    >
                      <span className="text-white text-xs font-semibold mb-2">{heights[index]}%</span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{month}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Subject-wise Attendance */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1100ms' }}>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Users className="w-6 h-6 mr-2 text-purple-600" />
            Subject-wise Attendance
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Attended</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Percentage</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {subjectAttendance.map((subject, index) => (
                  <tr 
                    key={subject.subject}
                    className={`hover:bg-gray-50 transition-colors duration-200 animate-slide-in-left`}
                    style={{ animationDelay: `${1200 + index * 100}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{subject.attended}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{subject.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                              subject.statusColor === 'green' ? 'bg-green-500' :
                              subject.statusColor === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ 
                              width: isVisible ? `${subject.percentage}%` : '0%',
                              transitionDelay: `${1300 + index * 100}ms`
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{subject.percentage}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        subject.statusColor === 'green' ? 'bg-green-100 text-green-800' :
                        subject.statusColor === 'yellow' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {getStatusIcon(subject.status)}
                        <span className="ml-1">{subject.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Attendance Goals */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1300ms' }}>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-2 text-orange-600" />
            Attendance Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Minimum Required (75%)</span>
                  <span className="text-sm font-bold text-green-600">✓ Achieved</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1500 ease-out"
                    style={{ width: isVisible ? '85%' : '0%' }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>75% Required</span>
                  <span>85% Current</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Target Goal (90%)</span>
                  <span className="text-sm font-bold text-orange-600">5% to go</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-1500 ease-out"
                    style={{ width: isVisible ? '85%' : '0%' }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>90% Target</span>
                  <span>85% Current</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse-slow">
                  <span className="text-2xl font-bold text-white">85%</span>
                </div>
                <p className="text-sm text-gray-600">Current Overall</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
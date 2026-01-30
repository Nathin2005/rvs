import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { FileText, TrendingUp, Award, BookOpen, Target, Star, BarChart3 } from 'lucide-react'

export const MarksPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-8 p-6 relative">
      {/* Page-specific animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Academic themed floating elements */}
        <div className="absolute top-20 right-20 w-16 h-16 border-2 border-purple-300/30 rounded-lg rotate-12 animate-spin-slow"></div>
        <div className="absolute bottom-32 left-32 w-12 h-12 border-2 border-blue-300/30 rounded-full animate-bounce-gentle animation-delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full animate-particle-float animation-delay-2000"></div>
        
        {/* Grade letters floating */}
        <div className="absolute top-1/4 left-1/4 text-6xl font-bold text-blue-200/20 animate-float-slow animation-delay-3000">A</div>
        <div className="absolute bottom-1/3 right-1/5 text-4xl font-bold text-purple-200/20 animate-float animation-delay-1500">B+</div>
        <div className="absolute top-2/3 left-1/5 text-5xl font-bold text-green-200/20 animate-float-fast animation-delay-4000">A+</div>
      </div>

      {/* Header */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="relative overflow-hidden bg-animated-gradient-blue rounded-2xl p-8 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-morphing"></div>
            <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full animate-wave animation-delay-2000"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm animate-glow">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Academic Performance</h1>
                <p className="text-blue-100 text-lg">View your marks and assessment details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Semester Selection */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '300ms' }}>
        <div className="glass-strong rounded-2xl p-6 shadow-lg border border-white/30 hover-lift">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-indigo-600" />
              Current Semester: 6
            </h3>
            <select className="input w-48 bg-white/80 backdrop-blur-sm">
              <option value="6">Semester 6</option>
              <option value="5">Semester 5</option>
              <option value="4">Semester 4</option>
              <option value="3">Semester 3</option>
            </select>
          </div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Overall CGPA', value: '8.5', icon: TrendingUp, color: 'blue', gradient: 'from-blue-500 to-blue-600' },
          { title: 'Current SGPA', value: '8.7', icon: Award, color: 'green', gradient: 'from-green-500 to-green-600' },
          { title: 'Total Credits', value: '120', icon: Target, color: 'purple', gradient: 'from-purple-500 to-purple-600' },
          { title: 'Percentage', value: '85%', icon: Star, color: 'orange', gradient: 'from-orange-500 to-orange-600' }
        ].map((stat, index) => (
          <div
            key={stat.title}
            className={`transform transition-all duration-700 hover:scale-105 interactive-card ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ animationDelay: `${500 + index * 200}ms` }}
          >
            <div className="glass rounded-2xl p-6 shadow-lg border border-white/20 group relative overflow-hidden">
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 animate-breathing`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{stat.title}</h3>
                
                {/* Animated progress indicator */}
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${stat.gradient} h-2 rounded-full transition-all duration-1500 ease-out`}
                      style={{ 
                        width: isVisible ? (stat.title === 'Overall CGPA' ? '85%' : 
                                           stat.title === 'Current SGPA' ? '87%' :
                                           stat.title === 'Total Credits' ? '75%' : '85%') : '0%',
                        transitionDelay: `${600 + index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subject-wise Marks */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1300ms' }}>
        <div className="glass-strong rounded-2xl p-6 shadow-lg border border-white/30 particles">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-purple-600" />
            Subject-wise Marks - Semester 6
          </h3>
          <div className="overflow-hidden rounded-xl border border-white/20 bg-white/50 backdrop-blur-sm">
            <table className="min-w-full divide-y divide-white/20">
              <thead className="bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Internal</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">External</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Credits</th>
                </tr>
              </thead>
              <tbody className="bg-white/30 backdrop-blur-sm divide-y divide-white/20">
                {[
                  { subject: 'Advanced Data Structures', internal: '45/50', external: '42/50', total: '87/100', grade: 'A', credits: '4', color: 'green' },
                  { subject: 'Machine Learning', internal: '48/50', external: '45/50', total: '93/100', grade: 'A+', credits: '4', color: 'blue' },
                  { subject: 'Software Engineering', internal: '40/50', external: '38/50', total: '78/100', grade: 'B+', credits: '3', color: 'yellow' }
                ].map((subject, index) => (
                  <tr 
                    key={subject.subject}
                    className={`hover:bg-white/40 transition-all duration-300 animate-slide-in-left hover-lift`}
                    style={{ animationDelay: `${1400 + index * 100}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{subject.internal}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{subject.external}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        subject.color === 'green' ? 'bg-green-100 text-green-800' :
                        subject.color === 'blue' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                      } animate-glow`}>
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{subject.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Assessment Breakdown */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1500ms' }}>
        <div className="glass-strong rounded-2xl p-6 shadow-lg border border-white/30">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Target className="w-6 h-6 mr-2 text-green-600" />
            Assessment Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2 animate-pulse-slow"></div>
                Internal Assessments
              </h4>
              {[
                { name: 'Assignment 1', score: '18/20', percentage: 90 },
                { name: 'Assignment 2', score: '15/20', percentage: 75 },
                { name: 'Mid-term Test', score: '8/10', percentage: 80 }
              ].map((assessment, index) => (
                <div key={assessment.name} className="flex justify-between items-center p-3 bg-white/40 rounded-lg backdrop-blur-sm hover-lift">
                  <span className="text-sm text-gray-700 font-medium">{assessment.name}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: isVisible ? `${assessment.percentage}%` : '0%',
                          transitionDelay: `${1600 + index * 100}ms`
                        }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{assessment.score}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-2 animate-pulse-slow animation-delay-500"></div>
                Practical Assessments
              </h4>
              {[
                { name: 'Lab Test 1', score: '22/25', percentage: 88 },
                { name: 'Lab Test 2', score: '20/25', percentage: 80 },
                { name: 'Project', score: '45/50', percentage: 90 }
              ].map((assessment, index) => (
                <div key={assessment.name} className="flex justify-between items-center p-3 bg-white/40 rounded-lg backdrop-blur-sm hover-lift">
                  <span className="text-sm text-gray-700 font-medium">{assessment.name}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: isVisible ? `${assessment.percentage}%` : '0%',
                          transitionDelay: `${1700 + index * 100}ms`
                        }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{assessment.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
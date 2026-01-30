import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Trophy, TrendingUp, Award, Star, CheckCircle, BarChart3, Target } from 'lucide-react'

export const ResultsPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-8 p-6 relative">
      {/* Page-specific animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Trophy and achievement themed elements */}
        <div className="absolute top-16 right-16 w-20 h-20 text-yellow-200/20 animate-spin-slow">
          <Trophy className="w-full h-full" />
        </div>
        <div className="absolute bottom-20 left-20 w-16 h-16 text-blue-200/20 animate-bounce-gentle animation-delay-1000">
          <Award className="w-full h-full" />
        </div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 text-purple-200/20 animate-float animation-delay-2000">
          <Star className="w-full h-full" />
        </div>
        
        {/* Floating grade elements */}
        <div className="absolute top-1/4 left-1/6 text-8xl font-bold text-green-200/10 animate-morphing animation-delay-3000">🏆</div>
        <div className="absolute bottom-1/4 right-1/6 text-6xl font-bold text-blue-200/10 animate-wave animation-delay-1500">🎓</div>
        <div className="absolute top-2/3 left-1/3 text-4xl font-bold text-purple-200/10 animate-particle-float animation-delay-4000">⭐</div>
      </div>

      {/* Header */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="relative overflow-hidden bg-animated-gradient rounded-2xl p-8 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-morphing"></div>
            <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full animate-wave animation-delay-2000"></div>
            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-white/5 rounded-full animate-particle-float animation-delay-1000"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm animate-glow">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Academic Results</h1>
                <p className="text-yellow-100 text-lg">View your semester results and academic performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Overall CGPA', value: '8.5', subtitle: 'Out of 10.0', icon: TrendingUp, color: 'blue', gradient: 'from-blue-500 to-blue-600' },
          { title: 'Class Rank', value: '5', subtitle: 'Out of 120', icon: Award, color: 'green', gradient: 'from-green-500 to-green-600' },
          { title: 'Credits Earned', value: '120', subtitle: 'Out of 160', icon: Target, color: 'purple', gradient: 'from-purple-500 to-purple-600' },
          { title: 'Percentage', value: '85.2%', subtitle: 'First Class', icon: Star, color: 'orange', gradient: 'from-orange-500 to-orange-600' }
        ].map((stat, index) => (
          <div
            key={stat.title}
            className={`transform transition-all duration-700 hover:scale-105 interactive-card ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ animationDelay: `${300 + index * 200}ms` }}
          >
            <div className="glass rounded-2xl p-6 shadow-lg border border-white/20 group relative overflow-hidden">
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10 text-center">
                <div className={`w-12 h-12 bg-${stat.color}-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 animate-breathing`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{stat.title}</h3>
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <p className="text-sm text-gray-500">{stat.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Results */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1100ms' }}>
        <div className="glass-strong rounded-2xl p-6 shadow-lg border border-white/30 particles">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-green-600" />
              Latest Results - Semester 6
            </h3>
            <div className="flex space-x-3">
              <button className="glass px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white/40 rounded-lg transition-all duration-300 hover-lift">
                Download Transcript
              </button>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 text-sm font-medium rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl animate-glow">
                Download Result
              </button>
            </div>
          </div>

          {/* Success notification */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 mb-6 animate-slide-in-left">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center animate-bounce-gentle">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="ml-4">
                <h4 className="text-sm font-semibold text-green-800">
                  Results Published ✨
                </h4>
                <p className="text-sm text-green-700">
                  Semester 6 results have been published on March 1, 2024
                </p>
              </div>
            </div>
          </div>

          {/* Results table */}
          <div className="overflow-hidden rounded-xl border border-white/20 bg-white/50 backdrop-blur-sm">
            <table className="min-w-full divide-y divide-white/20">
              <thead className="bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Subject Code</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Subject Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Credits</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Grade Points</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white/30 backdrop-blur-sm divide-y divide-white/20">
                {[
                  { code: 'CS601', name: 'Advanced Data Structures', credits: '4', grade: 'A', points: '9.0', status: 'Pass' },
                  { code: 'CS602', name: 'Machine Learning', credits: '4', grade: 'A+', points: '10.0', status: 'Pass' },
                  { code: 'CS603', name: 'Software Engineering', credits: '3', grade: 'B+', points: '8.0', status: 'Pass' }
                ].map((subject, index) => (
                  <tr 
                    key={subject.code}
                    className={`hover:bg-white/40 transition-all duration-300 animate-slide-in-left hover-lift`}
                    style={{ animationDelay: `${1200 + index * 100}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{subject.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{subject.credits}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        subject.grade === 'A+' ? 'bg-green-100 text-green-800' :
                        subject.grade === 'A' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                      } animate-glow`}>
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{subject.points}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {subject.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary stats */}
          <div className="mt-6 p-6 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: 'SGPA', value: '8.7', color: 'blue' },
                { label: 'CGPA', value: '8.5', color: 'green' },
                { label: 'Total Credits', value: '11', color: 'purple' },
                { label: 'Result', value: 'PASS', color: 'emerald' }
              ].map((stat, index) => (
                <div key={stat.label} className={`animate-scale-in`} style={{ animationDelay: `${1400 + index * 100}ms` }}>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className={`text-xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Previous Semester Results */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1500ms' }}>
        <div className="glass-strong rounded-2xl p-6 shadow-lg border border-white/30">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Trophy className="w-6 h-6 mr-2 text-yellow-600" />
            Previous Semester Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { semester: 'Semester 5', sgpa: '8.3', status: 'Pass', color: 'blue' },
              { semester: 'Semester 4', sgpa: '8.6', status: 'Pass', color: 'green' },
              { semester: 'Semester 3', sgpa: '8.1', status: 'Pass', color: 'purple' }
            ].map((result, index) => (
              <div
                key={result.semester}
                className={`glass border border-white/20 rounded-xl p-6 hover:bg-white/40 cursor-pointer transition-all duration-300 hover-lift interactive-card animate-scale-in`}
                style={{ animationDelay: `${1600 + index * 100}ms` }}
              >
                <div className="text-center">
                  <div className={`w-12 h-12 bg-${result.color}-50 rounded-xl flex items-center justify-center mx-auto mb-4 animate-breathing`}>
                    <Award className={`w-6 h-6 text-${result.color}-600`} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{result.semester}</h4>
                  <p className="text-sm text-gray-600 mb-1">SGPA: <span className="font-bold">{result.sgpa}</span></p>
                  <p className="text-sm text-gray-600 mb-3">Status: <span className="font-bold text-green-600">{result.status}</span></p>
                  <p className="text-xs text-blue-600 font-medium hover:underline">View Details →</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
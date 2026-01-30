import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, Users, CheckCircle, XCircle, Clock, Search, Filter, Save, Download, BarChart3 } from 'lucide-react'

interface Student {
  id: string
  rollNumber: string
  firstName: string
  lastName: string
  department: string
  batch: string
  semester: number
  profileImage?: string
}

interface AttendanceRecord {
  studentId: string
  status: 'present' | 'absent' | 'late'
  markedAt: Date
  notes?: string
}

export const MarkAttendancePage: React.FC = () => {
  const { user } = useAuth()
  const [isVisible, setIsVisible] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceRecord>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [showStats, setShowStats] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Mock data - replace with actual API calls
  const subjects = [
    'Data Structures',
    'Algorithms',
    'Database Systems',
    'Computer Networks',
    'Operating Systems'
  ]

  const classes = [
    'CSE-A (Semester 5)',
    'CSE-B (Semester 5)',
    'CSE-A (Semester 3)',
    'CSE-B (Semester 3)'
  ]

  const periods = [
    '1st Period (9:00 AM - 10:00 AM)',
    '2nd Period (10:00 AM - 11:00 AM)',
    '3rd Period (11:30 AM - 12:30 PM)',
    '4th Period (12:30 PM - 1:30 PM)',
    '5th Period (2:30 PM - 3:30 PM)',
    '6th Period (3:30 PM - 4:30 PM)'
  ]

  const students: Student[] = [
    {
      id: '1',
      rollNumber: 'CSE001',
      firstName: 'Aarav',
      lastName: 'Sharma',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    },
    {
      id: '2',
      rollNumber: 'CSE002',
      firstName: 'Priya',
      lastName: 'Patel',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    },
    {
      id: '3',
      rollNumber: 'CSE003',
      firstName: 'Rahul',
      lastName: 'Kumar',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    },
    {
      id: '4',
      rollNumber: 'CSE004',
      firstName: 'Ananya',
      lastName: 'Singh',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    },
    {
      id: '5',
      rollNumber: 'CSE005',
      firstName: 'Vikram',
      lastName: 'Gupta',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    },
    {
      id: '6',
      rollNumber: 'CSE006',
      firstName: 'Sneha',
      lastName: 'Reddy',
      department: 'Computer Science',
      batch: '2021-2025',
      semester: 5
    }
  ]

  const filteredStudents = students.filter(student =>
    student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        studentId,
        status,
        markedAt: new Date(),
        notes: prev[studentId]?.notes || ''
      }
    }))
  }

  const handleNotesChange = (studentId: string, notes: string) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        studentId,
        status: prev[studentId]?.status || 'present',
        markedAt: new Date(),
        notes
      }
    }))
  }

  const handleSaveAttendance = async () => {
    if (!selectedSubject || !selectedClass || !selectedPeriod) {
      alert('Please select Subject, Class, and Period before saving attendance.')
      return
    }

    setIsSaving(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSaving(false)
    alert('Attendance saved successfully!')
  }

  const handleMarkAllPresent = () => {
    const newRecords: Record<string, AttendanceRecord> = {}
    filteredStudents.forEach(student => {
      newRecords[student.id] = {
        studentId: student.id,
        status: 'present',
        markedAt: new Date(),
        notes: ''
      }
    })
    setAttendanceRecords(newRecords)
  }

  const getAttendanceStats = () => {
    const total = filteredStudents.length
    const marked = Object.keys(attendanceRecords).length
    const present = Object.values(attendanceRecords).filter(r => r.status === 'present').length
    const absent = Object.values(attendanceRecords).filter(r => r.status === 'absent').length
    const late = Object.values(attendanceRecords).filter(r => r.status === 'late').length
    
    return { total, marked, present, absent, late }
  }

  const stats = getAttendanceStats()

  const getStatusIcon = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'absent':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'late':
        return <Clock className="w-5 h-5 text-yellow-600" />
    }
  }

  const getStatusColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present':
        return 'bg-green-100 border-green-300 text-green-800'
      case 'absent':
        return 'bg-red-100 border-red-300 text-red-800'
      case 'late':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800'
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-green-400/20 to-cyan-400/20 rounded-full animate-blob animation-delay-2000 filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-orange-400/15 to-pink-400/15 rounded-full animate-morphing animation-delay-4000 filter blur-2xl"></div>
      </div>

      <div className="relative z-10 space-y-8 p-6">
        {/* Header */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative overflow-hidden glass-strong rounded-3xl p-8 text-white bg-animated-gradient-blue hover-lift">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-4 right-8 w-20 h-20 bg-white/10 rounded-full animate-float animation-delay-1000"></div>
              <div className="absolute bottom-6 left-12 w-16 h-16 bg-white/5 rounded-full animate-bounce-gentle animation-delay-2000"></div>
              <div className="absolute top-1/2 right-1/4 w-12 h-12 border border-white/20 rounded-lg rotate-45 animate-spin-slow"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center backdrop-blur-sm animate-glow">
                    <Users className="w-10 h-10 text-white animate-bounce-gentle" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 border-2 border-white/30 rounded-3xl animate-spin-slow"></div>
                </div>
                <div className="animate-slide-in-right animation-delay-300">
                  <h1 className="text-4xl font-bold mb-2 animate-fade-in-up">
                    Mark <span className="gradient-text">Attendance</span>
                  </h1>
                  <p className="text-blue-100 text-xl animate-fade-in-up animation-delay-500">
                    Record student attendance for your classes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Class Selection */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '300ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center animate-slide-in-left">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                <Calendar className="w-6 h-6 text-white animate-bounce-gentle" />
              </div>
              <span className="gradient-text-blue">Class Details</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="animate-fade-in-up animation-delay-500">
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                />
              </div>
              
              <div className="animate-fade-in-up animation-delay-600">
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
              
              <div className="animate-fade-in-up animation-delay-700">
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Class
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                >
                  <option value="">Select Class</option>
                  {classes.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
              
              <div className="animate-fade-in-up animation-delay-800">
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Period
                </label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                >
                  <option value="">Select Period</option>
                  {periods.map(period => (
                    <option key={period} value={period}>{period}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '600ms' }}>
          <div className="glass-strong rounded-3xl p-6 hover-lift">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => {
                    const confirmed = window.confirm('Export attendance data to Excel?')
                    if (confirmed) {
                      alert('Attendance data exported successfully!')
                    }
                  }}
                  className="btn-secondary px-4 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Present: {stats.present}</span>
                  <div className="w-3 h-3 bg-red-500 rounded-full ml-4"></div>
                  <span>Absent: {stats.absent}</span>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full ml-4"></div>
                  <span>Late: {stats.late}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Progress:</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${stats.total > 0 ? (stats.marked / stats.total) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {stats.marked}/{stats.total}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Search and Filter Controls */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '700ms' }}>
          <div className="glass-strong rounded-3xl p-6 hover-lift">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input pl-10 w-64 hover-glow focus:scale-105 transition-all duration-300"
                  />
                </div>
                
                <button
                  onClick={() => setShowStats(!showStats)}
                  className="btn-secondary px-4 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Stats</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleMarkAllPresent}
                  className="btn-secondary px-4 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Mark All Present</span>
                </button>
                
                <button
                  onClick={handleSaveAttendance}
                  disabled={isSaving}
                  className="btn-primary px-6 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300 disabled:opacity-50"
                >
                  {isSaving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{isSaving ? 'Saving...' : 'Save Attendance'}</span>
                </button>
              </div>
            </div>
            
            {/* Stats Display */}
            {showStats && (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4 animate-fade-in-up">
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">Total Students</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-purple-600">{stats.marked}</div>
                  <div className="text-sm text-gray-600">Marked</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-green-600">{stats.present}</div>
                  <div className="text-sm text-gray-600">Present</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-red-600">{stats.absent}</div>
                  <div className="text-sm text-gray-600">Absent</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-yellow-600">{stats.late}</div>
                  <div className="text-sm text-gray-600">Late</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Student List */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '900ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center animate-slide-in-left">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                <Users className="w-6 h-6 text-white animate-bounce-gentle" />
              </div>
              <span className="gradient-text-blue">Student Attendance</span>
              <span className="ml-4 text-lg text-gray-600">({filteredStudents.length} students)</span>
            </h3>
            
            <div className="space-y-4">
              {filteredStudents.map((student, index) => {
                const attendance = attendanceRecords[student.id]
                return (
                  <div
                    key={student.id}
                    className={`interactive-card p-6 rounded-2xl glass hover:glass-strong transition-all duration-500 animate-fade-in-up animation-delay-${800 + index * 100}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.firstName + ' ' + student.lastName)}&size=64&background=3b82f6&color=ffffff&bold=true&format=svg`}
                            alt={`${student.firstName} ${student.lastName}`}
                            className="w-16 h-16 rounded-2xl border-2 border-white shadow-lg"
                          />
                          {attendance && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center">
                              {getStatusIcon(attendance.status)}
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">
                            {student.firstName} {student.lastName}
                          </h4>
                          <p className="text-gray-600">{student.rollNumber}</p>
                          <p className="text-sm text-gray-500">
                            {student.department} • Semester {student.semester}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex space-x-2">
                          {(['present', 'late', 'absent'] as const).map((status) => (
                            <button
                              key={status}
                              onClick={() => handleAttendanceChange(student.id, status)}
                              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-2 ${
                                attendance?.status === status
                                  ? getStatusColor(status)
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {getStatusIcon(status)}
                              <span className="capitalize">{status}</span>
                            </button>
                          ))}
                        </div>
                        
                        <input
                          type="text"
                          placeholder="Notes..."
                          value={attendance?.notes || ''}
                          onChange={(e) => handleNotesChange(student.id, e.target.value)}
                          className="input w-32 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
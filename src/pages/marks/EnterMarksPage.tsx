import React, { useState, useEffect } from 'react'
import { FileText, Users, Save, Download, Calculator, TrendingUp, Award, AlertTriangle } from 'lucide-react'

interface Student {
  id: string
  rollNumber: string
  firstName: string
  lastName: string
  department: string
  batch: string
  semester: number
}

interface MarksEntry {
  studentId: string
  internalMarks: number
  externalMarks: number
  totalMarks: number
  grade: string
  remarks?: string
}

interface Assessment {
  id: string
  name: string
  type: 'internal' | 'external' | 'assignment' | 'project'
  maxMarks: number
  weightage: number
}

export const EnterMarksPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedAssessment, setSelectedAssessment] = useState('')
  const [marksEntries, setMarksEntries] = useState<Record<string, MarksEntry>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [showStatistics, setShowStatistics] = useState(false)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Mock data
  const subjects = [
    'Data Structures',
    'Algorithms',
    'Database Systems',
    'Computer Networks',
    'Operating Systems',
    'Software Engineering'
  ]

  const classes = [
    'CSE-A (Semester 5)',
    'CSE-B (Semester 5)',
    'CSE-A (Semester 3)',
    'CSE-B (Semester 3)'
  ]

  const assessments: Assessment[] = [
    { id: '1', name: 'Mid-Term Examination', type: 'internal', maxMarks: 50, weightage: 30 },
    { id: '2', name: 'End-Term Examination', type: 'external', maxMarks: 100, weightage: 60 },
    { id: '3', name: 'Assignment 1', type: 'assignment', maxMarks: 25, weightage: 5 },
    { id: '4', name: 'Project Work', type: 'project', maxMarks: 50, weightage: 15 }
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

  const calculateGrade = (marks: number, maxMarks: number): string => {
    const percentage = (marks / maxMarks) * 100
    if (percentage >= 90) return 'A+'
    if (percentage >= 80) return 'A'
    if (percentage >= 70) return 'B+'
    if (percentage >= 60) return 'B'
    if (percentage >= 50) return 'C+'
    if (percentage >= 40) return 'C'
    return 'F'
  }

  const getGradeColor = (grade: string): string => {
    switch (grade) {
      case 'A+':
      case 'A': return 'text-green-600 bg-green-100'
      case 'B+':
      case 'B': return 'text-blue-600 bg-blue-100'
      case 'C+':
      case 'C': return 'text-yellow-600 bg-yellow-100'
      case 'F': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleMarksChange = (studentId: string, field: 'internalMarks' | 'externalMarks', value: string) => {
    const numValue = parseFloat(value) || 0
    const selectedAssessmentData = assessments.find(a => a.id === selectedAssessment)
    
    if (!selectedAssessmentData) return

    // Validation
    const errors = { ...validationErrors }
    if (numValue > selectedAssessmentData.maxMarks) {
      errors[`${studentId}-${field}`] = `Maximum marks allowed: ${selectedAssessmentData.maxMarks}`
    } else if (numValue < 0) {
      errors[`${studentId}-${field}`] = 'Marks cannot be negative'
    } else {
      delete errors[`${studentId}-${field}`]
    }
    setValidationErrors(errors)

    const currentEntry = marksEntries[studentId] || {
      studentId,
      internalMarks: 0,
      externalMarks: 0,
      totalMarks: 0,
      grade: '',
      remarks: ''
    }

    const updatedEntry = {
      ...currentEntry,
      [field]: numValue
    }

    // Calculate total and grade based on assessment type
    if (selectedAssessmentData.type === 'internal') {
      updatedEntry.totalMarks = updatedEntry.internalMarks
    } else if (selectedAssessmentData.type === 'external') {
      updatedEntry.totalMarks = updatedEntry.externalMarks
    } else {
      updatedEntry.totalMarks = updatedEntry.internalMarks + updatedEntry.externalMarks
    }

    updatedEntry.grade = calculateGrade(updatedEntry.totalMarks, selectedAssessmentData.maxMarks)

    setMarksEntries(prev => ({
      ...prev,
      [studentId]: updatedEntry
    }))
  }

  const handleRemarksChange = (studentId: string, remarks: string) => {
    setMarksEntries(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        studentId,
        internalMarks: prev[studentId]?.internalMarks || 0,
        externalMarks: prev[studentId]?.externalMarks || 0,
        totalMarks: prev[studentId]?.totalMarks || 0,
        grade: prev[studentId]?.grade || '',
        remarks
      }
    }))
  }

  const handleSaveMarks = async () => {
    if (!selectedSubject || !selectedClass || !selectedAssessment) {
      alert('Please select Subject, Class, and Assessment before saving marks.')
      return
    }

    if (Object.keys(validationErrors).length > 0) {
      alert('Please fix validation errors before saving.')
      return
    }

    setIsSaving(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSaving(false)
    alert('Marks saved successfully!')
  }

  const getStatistics = () => {
    const entries = Object.values(marksEntries)
    if (entries.length === 0) return null

    const totalStudents = students.length
    const markedStudents = entries.length
    const totalMarks = entries.reduce((sum, entry) => sum + entry.totalMarks, 0)
    const averageMarks = totalMarks / entries.length
    const highestMarks = Math.max(...entries.map(e => e.totalMarks))
    const lowestMarks = Math.min(...entries.map(e => e.totalMarks))
    
    const gradeDistribution = entries.reduce((acc, entry) => {
      acc[entry.grade] = (acc[entry.grade] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      totalStudents,
      markedStudents,
      averageMarks: averageMarks.toFixed(2),
      highestMarks,
      lowestMarks,
      gradeDistribution
    }
  }

  const stats = getStatistics()
  const selectedAssessmentData = assessments.find(a => a.id === selectedAssessment)

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full animate-blob animation-delay-2000 filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-green-400/15 to-teal-400/15 rounded-full animate-morphing animation-delay-4000 filter blur-2xl"></div>
      </div>

      <div className="relative z-10 space-y-8 p-6">
        {/* Header */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative overflow-hidden glass-strong rounded-3xl p-8 text-white bg-animated-gradient hover-lift">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-4 right-8 w-20 h-20 bg-white/10 rounded-full animate-float animation-delay-1000"></div>
              <div className="absolute bottom-6 left-12 w-16 h-16 bg-white/5 rounded-full animate-bounce-gentle animation-delay-2000"></div>
              <div className="absolute top-1/2 right-1/4 w-12 h-12 border border-white/20 rounded-lg rotate-45 animate-spin-slow"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center backdrop-blur-sm animate-glow">
                    <FileText className="w-10 h-10 text-white animate-bounce-gentle" />
                  </div>
                  <div className="absolute inset-0 w-20 h-20 border-2 border-white/30 rounded-3xl animate-spin-slow"></div>
                </div>
                <div className="animate-slide-in-right animation-delay-300">
                  <h1 className="text-4xl font-bold mb-2 animate-fade-in-up">
                    Enter <span className="gradient-text">Marks</span>
                  </h1>
                  <p className="text-blue-100 text-xl animate-fade-in-up animation-delay-500">
                    Record and manage student assessment marks
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assessment Selection */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '300ms' }}>
          <div className="glass-strong rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center animate-slide-in-left">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                <Calculator className="w-6 h-6 text-white animate-bounce-gentle" />
              </div>
              <span className="gradient-text-blue">Assessment Details</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="animate-fade-in-up animation-delay-500">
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
              
              <div className="animate-fade-in-up animation-delay-600">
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
              
              <div className="animate-fade-in-up animation-delay-700">
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Assessment
                </label>
                <select
                  value={selectedAssessment}
                  onChange={(e) => setSelectedAssessment(e.target.value)}
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                >
                  <option value="">Select Assessment</option>
                  {assessments.map(assessment => (
                    <option key={assessment.id} value={assessment.id}>
                      {assessment.name} (Max: {assessment.maxMarks})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Assessment Info */}
            {selectedAssessmentData && (
              <div className="mt-6 p-4 glass rounded-2xl animate-fade-in-up animation-delay-800">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-purple-600">{selectedAssessmentData.maxMarks}</div>
                    <div className="text-sm text-gray-600">Max Marks</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-600">{selectedAssessmentData.weightage}%</div>
                    <div className="text-sm text-gray-600">Weightage</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-600 capitalize">{selectedAssessmentData.type}</div>
                    <div className="text-sm text-gray-600">Type</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-orange-600">{students.length}</div>
                    <div className="text-sm text-gray-600">Students</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '500ms' }}>
          <div className="glass-strong rounded-3xl p-6 hover-lift">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowStatistics(!showStatistics)}
                  className="btn-secondary px-4 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Statistics</span>
                </button>
                
                <button
                  onClick={() => {
                    const confirmed = window.confirm('Export marks data to Excel?')
                    if (confirmed) {
                      alert('Marks data exported successfully!')
                    }
                  }}
                  className="btn-secondary px-4 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
              
              <button
                onClick={handleSaveMarks}
                disabled={isSaving}
                className="btn-primary px-6 py-2 flex items-center space-x-2 hover:scale-105 transition-all duration-300 disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{isSaving ? 'Saving...' : 'Save Marks'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Panel */}
        {showStatistics && stats && (
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '600ms' }}>
            <div className="glass-strong rounded-3xl p-8 hover-lift animate-fade-in-up">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                  <Award className="w-6 h-6 text-white animate-bounce-gentle" />
                </div>
                <span className="gradient-text-blue">Assessment Statistics</span>
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-6">
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-blue-600">{stats.markedStudents}/{stats.totalStudents}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-green-600">{stats.averageMarks}</div>
                  <div className="text-sm text-gray-600">Average</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-purple-600">{stats.highestMarks}</div>
                  <div className="text-sm text-gray-600">Highest</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-orange-600">{stats.lowestMarks}</div>
                  <div className="text-sm text-gray-600">Lowest</div>
                </div>
                <div className="text-center p-4 glass rounded-2xl">
                  <div className="text-2xl font-bold text-red-600">{selectedAssessmentData?.maxMarks || 0}</div>
                  <div className="text-sm text-gray-600">Max Marks</div>
                </div>
              </div>

              {/* Grade Distribution */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {Object.entries(stats.gradeDistribution).map(([grade, count]) => (
                  <div key={grade} className="text-center p-3 glass rounded-xl">
                    <div className={`text-lg font-bold ${getGradeColor(grade).split(' ')[0]}`}>{count}</div>
                    <div className="text-sm text-gray-600">Grade {grade}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Student Marks Entry */}
        {selectedAssessmentData && (
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '700ms' }}>
            <div className="glass-strong rounded-3xl p-8 hover-lift">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center animate-slide-in-left">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                  <Users className="w-6 h-6 text-white animate-bounce-gentle" />
                </div>
                <span className="gradient-text-blue">Student Marks Entry</span>
                <span className="ml-4 text-lg text-gray-600">({students.length} students)</span>
              </h3>
              
              <div className="space-y-4">
                {students.map((student, index) => {
                  const entry = marksEntries[student.id]
                  const hasError = Object.keys(validationErrors).some(key => key.startsWith(student.id))
                  
                  return (
                    <div
                      key={student.id}
                      className={`interactive-card p-6 rounded-2xl glass hover:glass-strong transition-all duration-500 animate-fade-in-up animation-delay-${800 + index * 100} ${
                        hasError ? 'ring-2 ring-red-300' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <img
                              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.firstName + ' ' + student.lastName)}&size=64&background=3b82f6&color=ffffff&bold=true&format=svg`}
                              alt={`${student.firstName} ${student.lastName}`}
                              className="w-16 h-16 rounded-2xl border-2 border-white shadow-lg"
                            />
                            {entry && (
                              <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full ${getGradeColor(entry.grade)} shadow-lg flex items-center justify-center text-xs font-bold`}>
                                {entry.grade}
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
                          {selectedAssessmentData.type !== 'external' && (
                            <div className="flex flex-col">
                              <label className="text-xs font-semibold text-gray-600 mb-1">Internal Marks</label>
                              <input
                                type="number"
                                min="0"
                                max={selectedAssessmentData.maxMarks}
                                value={entry?.internalMarks || ''}
                                onChange={(e) => handleMarksChange(student.id, 'internalMarks', e.target.value)}
                                className={`input w-24 text-center ${
                                  validationErrors[`${student.id}-internalMarks`] ? 'border-red-500' : ''
                                }`}
                                placeholder="0"
                              />
                            </div>
                          )}
                          
                          {selectedAssessmentData.type !== 'internal' && (
                            <div className="flex flex-col">
                              <label className="text-xs font-semibold text-gray-600 mb-1">External Marks</label>
                              <input
                                type="number"
                                min="0"
                                max={selectedAssessmentData.maxMarks}
                                value={entry?.externalMarks || ''}
                                onChange={(e) => handleMarksChange(student.id, 'externalMarks', e.target.value)}
                                className={`input w-24 text-center ${
                                  validationErrors[`${student.id}-externalMarks`] ? 'border-red-500' : ''
                                }`}
                                placeholder="0"
                              />
                            </div>
                          )}
                          
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-600 mb-1">Total</label>
                            <div className="w-20 h-10 bg-gray-100 rounded-md flex items-center justify-center font-bold text-gray-800">
                              {entry?.totalMarks || 0}
                            </div>
                          </div>
                          
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-600 mb-1">Grade</label>
                            <div className={`w-16 h-10 rounded-md flex items-center justify-center font-bold text-sm ${
                              entry ? getGradeColor(entry.grade) : 'bg-gray-100 text-gray-400'
                            }`}>
                              {entry?.grade || '-'}
                            </div>
                          </div>
                          
                          <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-600 mb-1">Remarks</label>
                            <input
                              type="text"
                              value={entry?.remarks || ''}
                              onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                              className="input w-32 text-sm"
                              placeholder="Optional"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Validation Errors */}
                      {hasError && (
                        <div className="mt-3 flex items-center space-x-2 text-red-600 text-sm">
                          <AlertTriangle className="w-4 h-4" />
                          <span>
                            {Object.entries(validationErrors)
                              .filter(([key]) => key.startsWith(student.id))
                              .map(([, error]) => error)
                              .join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
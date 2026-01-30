// User Types
export type UserRole = 'student' | 'faculty' | 'admin'

export interface User {
  id: string
  collegeId: string
  email: string
  role: UserRole
  profile: StudentProfile | FacultyProfile | AdminProfile
  isActive: boolean
  lastLogin: Date
}

export interface StudentProfile {
  rollNumber: string
  firstName: string
  lastName: string
  department: string
  batch: string
  semester: number
  address: Address
  phoneNumber: string
  parentContact: ParentContact
  academicYear: string
}

export interface FacultyProfile {
  employeeId: string
  firstName: string
  lastName: string
  department: string
  designation: string
  subjects: string[]
  phoneNumber: string
  address: Address
}

export interface AdminProfile {
  employeeId: string
  firstName: string
  lastName: string
  department: string
  permissions: string[]
  phoneNumber: string
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface ParentContact {
  fatherName: string
  motherName: string
  guardianPhone: string
  guardianEmail: string
}

// Authentication Types
export interface LoginCredentials {
  collegeId: string
  password: string
  role: UserRole
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
}

// Dashboard Types
export interface DashboardData {
  attendancePercentage: number
  feeStatus: FeeStatus
  latestResults: ResultSummary[]
  alerts: Alert[]
}

export interface FeeStatus {
  totalDue: number
  totalPaid: number
  overdueAmount: number
  status: 'paid' | 'due' | 'overdue'
}

export interface ResultSummary {
  subjectName: string
  marks: number
  maxMarks: number
  grade: string
}

export interface Alert {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  dismissible: boolean
  createdAt: Date
}

// Attendance Types
export interface AttendanceRecord {
  id: string
  studentId: string
  subjectId: string
  facultyId: string
  date: Date
  status: 'present' | 'absent' | 'late'
  markedAt: Date
  lastModified: Date
  modifiedBy: string
}

// Common Types
export interface SelectOption {
  value: string
  label: string
}
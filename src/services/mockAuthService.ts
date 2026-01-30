import { LoginCredentials, AuthResponse, User, StudentProfile, FacultyProfile, AdminProfile } from '@/types'

// Mock user data
const mockUsers: Record<string, { user: User; password: string }> = {
  'STU001': {
    password: 'password123',
    user: {
      id: '1',
      collegeId: 'STU001',
      email: 'john.doe@college.edu',
      role: 'student',
      profile: {
        rollNumber: 'STU001',
        firstName: 'John',
        lastName: 'Doe',
        department: 'Computer Science',
        batch: '2024',
        semester: 6,
        address: {
          street: '123 Main St',
          city: 'Springfield',
          state: 'IL',
          zipCode: '62701',
          country: 'USA'
        },
        phoneNumber: '+1-555-0123',
        parentContact: {
          fatherName: 'Robert Doe',
          motherName: 'Jane Doe',
          guardianPhone: '+1-555-0124',
          guardianEmail: 'robert.doe@email.com'
        },
        academicYear: '2023-24'
      } as StudentProfile,
      isActive: true,
      lastLogin: new Date()
    }
  },
  'FAC001': {
    password: 'faculty123',
    user: {
      id: '2',
      collegeId: 'FAC001',
      email: 'prof.smith@college.edu',
      role: 'faculty',
      profile: {
        employeeId: 'FAC001',
        firstName: 'Sarah',
        lastName: 'Smith',
        department: 'Computer Science',
        designation: 'Associate Professor',
        subjects: ['Data Structures', 'Algorithms', 'Database Systems'],
        phoneNumber: '+1-555-0125',
        address: {
          street: '456 Oak Ave',
          city: 'Springfield',
          state: 'IL',
          zipCode: '62702',
          country: 'USA'
        }
      } as FacultyProfile,
      isActive: true,
      lastLogin: new Date()
    }
  },
  'ADM001': {
    password: 'admin123',
    user: {
      id: '3',
      collegeId: 'ADM001',
      email: 'admin@college.edu',
      role: 'admin',
      profile: {
        employeeId: 'ADM001',
        firstName: 'Michael',
        lastName: 'Johnson',
        department: 'Administration',
        permissions: ['user_management', 'system_config', 'reports'],
        phoneNumber: '+1-555-0126'
      } as AdminProfile,
      isActive: true,
      lastLogin: new Date()
    }
  }
}

class MockAuthService {
  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate network delay
    await this.delay(1000)

    const userRecord = mockUsers[credentials.collegeId]
    
    if (!userRecord || userRecord.password !== credentials.password) {
      throw new Error('Invalid credentials')
    }

    if (userRecord.user.role !== credentials.role) {
      throw new Error('Invalid role selected')
    }

    const token = `mock-jwt-token-${Date.now()}`
    const refreshToken = `mock-refresh-token-${Date.now()}`

    return {
      user: userRecord.user,
      token,
      refreshToken
    }
  }

  async logout(): Promise<void> {
    await this.delay(500)
    // Mock logout - just simulate delay
  }

  async getCurrentUser(): Promise<User> {
    await this.delay(500)
    
    const token = localStorage.getItem('token')
    if (!token || !token.startsWith('mock-jwt-token')) {
      throw new Error('Invalid token')
    }

    // Extract user info from token (in a real app, this would be decoded from JWT)
    // For now, we'll determine user based on what's in localStorage or default to student
    const refreshToken = localStorage.getItem('refreshToken')
    
    // Try to determine which user based on when they logged in
    // In a real app, this info would be in the JWT token
    // For demo purposes, we'll return the student user
    // You can modify this logic to return different users based on your needs
    
    return mockUsers['STU001'].user
  }

  async refreshToken(): Promise<AuthResponse> {
    await this.delay(500)
    
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken || !refreshToken.startsWith('mock-refresh-token')) {
      throw new Error('Invalid refresh token')
    }

    const newToken = `mock-jwt-token-${Date.now()}`
    const newRefreshToken = `mock-refresh-token-${Date.now()}`

    return {
      user: mockUsers['STU001'].user,
      token: newToken,
      refreshToken: newRefreshToken
    }
  }

  async forgotPassword(email: string): Promise<void> {
    await this.delay(1000)
    console.log(`Password reset email sent to: ${email}`)
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await this.delay(1000)
    console.log(`Password reset for token: ${token}`)
  }

  async verifyOTP(collegeId: string, otp: string): Promise<void> {
    await this.delay(1000)
    if (otp !== '123456') {
      throw new Error('Invalid OTP')
    }
  }
}

export const mockAuthService = new MockAuthService()
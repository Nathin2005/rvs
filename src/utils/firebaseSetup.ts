import { collection, doc, setDoc, getDocs } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { StudentProfile, FacultyProfile, AdminProfile } from '@/types'

// Sample data for initial setup
const sampleStudents = [
  {
    id: 'student1',
    collegeId: 'STU001',
    email: 'john.doe@college.edu',
    role: 'student' as const,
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
]

const sampleFaculty = [
  {
    id: 'faculty1',
    collegeId: 'FAC001',
    email: 'prof.smith@college.edu',
    role: 'faculty' as const,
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
]

const sampleAdmins = [
  {
    id: 'admin1',
    collegeId: 'ADM001',
    email: 'admin@college.edu',
    role: 'admin' as const,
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
]

// Function to initialize sample data in Firestore
export const initializeSampleData = async () => {
  try {
    console.log('Initializing sample data...')

    // Check if data already exists
    const usersSnapshot = await getDocs(collection(db, 'users'))
    if (!usersSnapshot.empty) {
      console.log('Sample data already exists')
      return
    }

    // Add sample students
    for (const student of sampleStudents) {
      await setDoc(doc(db, 'users', student.id), {
        ...student,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }

    // Add sample faculty
    for (const faculty of sampleFaculty) {
      await setDoc(doc(db, 'users', faculty.id), {
        ...faculty,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }

    // Add sample admins
    for (const admin of sampleAdmins) {
      await setDoc(doc(db, 'users', admin.id), {
        ...admin,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }

    console.log('Sample data initialized successfully!')
  } catch (error) {
    console.error('Error initializing sample data:', error)
    throw error
  }
}

// Function to create Firestore collections structure
export const initializeFirestoreCollections = async () => {
  try {
    console.log('Initializing Firestore collections...')

    // Create sample documents to initialize collections
    const collections = [
      'users',
      'attendance',
      'marks',
      'fees',
      'results',
      'notifications',
      'subjects',
      'classes'
    ]

    for (const collectionName of collections) {
      const docRef = doc(db, collectionName, '_init')
      await setDoc(docRef, {
        initialized: true,
        createdAt: new Date()
      })
    }

    console.log('Firestore collections initialized successfully!')
  } catch (error) {
    console.error('Error initializing Firestore collections:', error)
    throw error
  }
}

// Function to setup initial admin user
export const setupInitialAdmin = async (
  email: string,
  password: string,
  collegeId: string,
  firstName: string,
  lastName: string
) => {
  try {
    const { firebaseAuthService } = await import('@/services/firebaseAuthService')
    
    const adminProfile: AdminProfile = {
      employeeId: collegeId,
      firstName,
      lastName,
      department: 'Administration',
      permissions: ['user_management', 'system_config', 'reports', 'all_access'],
      phoneNumber: ''
    }

    await firebaseAuthService.createInitialAdmin(email, password, collegeId, adminProfile)
    console.log('Initial admin user created successfully!')
  } catch (error) {
    console.error('Error creating initial admin:', error)
    throw error
  }
}
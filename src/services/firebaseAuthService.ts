import {
  signInWithEmailAndPassword,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth'
import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore'
import { auth, db, googleProvider } from '@/config/firebase'
import { LoginCredentials, AuthResponse, User, UserRole, StudentProfile, FacultyProfile, AdminProfile } from '@/types'

class FirebaseAuthService {
  // Listen to auth state changes
  onAuthStateChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const user = await this.getUserProfile(firebaseUser.uid)
          callback(user)
        } catch (error) {
          console.error('Error getting user profile:', error)
          callback(null)
        }
      } else {
        callback(null)
      }
    })
  }

  // Login with college ID and password
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // First, find the user by college ID
      const userDoc = await this.findUserByCollegeId(credentials.collegeId)
      
      if (!userDoc) {
        throw new Error('Invalid college ID')
      }

      // Check if the role matches
      if (userDoc.role !== credentials.role) {
        throw new Error('Invalid role selected')
      }

      // Sign in with email and password
      const userCredential = await signInWithEmailAndPassword(
        auth,
        userDoc.email,
        credentials.password
      )

      const user = await this.getUserProfile(userCredential.user.uid)
      const token = await userCredential.user.getIdToken()

      return {
        user,
        token,
        refreshToken: '' // Firebase handles token refresh automatically
      }
    } catch (error: any) {
      if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
        throw new Error('Invalid credentials')
      }
      throw new Error(error.message || 'Login failed')
    }
  }

  // Login with Google
  async loginWithGoogle(): Promise<AuthResponse> {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const firebaseUser = result.user

      // Check if user profile exists in Firestore
      let user = await this.getUserProfile(firebaseUser.uid)
      
      if (!user) {
        // If user doesn't exist, create a basic profile
        // In a real app, you might want to redirect to a profile completion page
        throw new Error('User profile not found. Please contact administrator.')
      }

      const token = await firebaseUser.getIdToken()

      return {
        user,
        token,
        refreshToken: ''
      }
    } catch (error: any) {
      throw new Error(error.message || 'Google sign-in failed')
    }
  }

  // Register new user
  async register(
    email: string,
    password: string,
    collegeId: string,
    role: UserRole,
    profile: StudentProfile | FacultyProfile | AdminProfile
  ): Promise<AuthResponse> {
    try {
      // Check if college ID already exists
      const existingUser = await this.findUserByCollegeId(collegeId)
      if (existingUser) {
        throw new Error('College ID already exists')
      }

      // Create Firebase user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Update display name
      await updateProfile(firebaseUser, {
        displayName: `${profile.firstName} ${profile.lastName}`
      })

      // Create user profile in Firestore
      const user: User = {
        id: firebaseUser.uid,
        collegeId,
        email,
        role,
        profile,
        isActive: true,
        lastLogin: new Date()
      }

      await setDoc(doc(db, 'users', firebaseUser.uid), {
        ...user,
        createdAt: new Date(),
        updatedAt: new Date()
      })

      const token = await firebaseUser.getIdToken()

      return {
        user,
        token,
        refreshToken: ''
      }
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('Email already in use')
      }
      if (error.code === 'auth/weak-password') {
        throw new Error('Password is too weak')
      }
      throw new Error(error.message || 'Registration failed')
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      await signOut(auth)
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed')
    }
  }

  // Get current user
  async getCurrentUser(): Promise<User> {
    const firebaseUser = auth.currentUser
    if (!firebaseUser) {
      throw new Error('No authenticated user')
    }

    return await this.getUserProfile(firebaseUser.uid)
  }

  // Refresh token (Firebase handles this automatically)
  async refreshToken(): Promise<AuthResponse> {
    const firebaseUser = auth.currentUser
    if (!firebaseUser) {
      throw new Error('No authenticated user')
    }

    const user = await this.getUserProfile(firebaseUser.uid)
    const token = await firebaseUser.getIdToken(true) // Force refresh

    return {
      user,
      token,
      refreshToken: ''
    }
  }

  // Forgot password
  async forgotPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email)
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        throw new Error('No user found with this email')
      }
      throw new Error(error.message || 'Failed to send password reset email')
    }
  }

  // Reset password (handled by Firebase email link)
  async resetPassword(token: string, password: string): Promise<void> {
    // This is handled by Firebase's email link flow
    // The actual password reset happens in the Firebase Auth UI
    throw new Error('Password reset is handled by Firebase email link')
  }

  // Verify OTP (not used with Firebase Auth)
  async verifyOTP(collegeId: string, otp: string): Promise<void> {
    // This method is not needed with Firebase Auth
    // Firebase handles email verification automatically
    throw new Error('OTP verification not needed with Firebase Auth')
  }

  // Helper method to get user profile from Firestore
  private async getUserProfile(uid: string): Promise<User> {
    const userDoc = await getDoc(doc(db, 'users', uid))
    
    if (!userDoc.exists()) {
      throw new Error('User profile not found')
    }

    const userData = userDoc.data()
    return {
      id: uid,
      collegeId: userData.collegeId,
      email: userData.email,
      role: userData.role,
      profile: userData.profile,
      isActive: userData.isActive,
      lastLogin: userData.lastLogin?.toDate() || new Date()
    }
  }

  // Helper method to find user by college ID
  private async findUserByCollegeId(collegeId: string): Promise<any> {
    const usersRef = collection(db, 'users')
    const q = query(usersRef, where('collegeId', '==', collegeId))
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return null
    }

    const userDoc = querySnapshot.docs[0]
    return userDoc.data()
  }

  // Method to create initial admin user (for setup)
  async createInitialAdmin(
    email: string,
    password: string,
    collegeId: string,
    profile: AdminProfile
  ): Promise<void> {
    try {
      await this.register(email, password, collegeId, 'admin', profile)
    } catch (error) {
      console.error('Failed to create initial admin:', error)
      throw error
    }
  }
}

export const firebaseAuthService = new FirebaseAuthService()
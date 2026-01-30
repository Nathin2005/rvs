# Firebase Integration Setup Guide

This guide will help you integrate Firebase Authentication and Firestore database with your College Student Portal.

## Prerequisites

1. A Firebase project created in the [Firebase Console](https://console.firebase.google.com/)
2. Firebase SDK configuration details from your project
3. Google service account JSON file (if using server-side features)

## Step 1: Firebase Project Setup

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project"
   - Follow the setup wizard

2. **Enable Authentication**
   - In your Firebase project, go to "Authentication"
   - Click "Get started"
   - Go to "Sign-in method" tab
   - Enable "Email/Password" provider
   - Enable "Google" provider (optional)

3. **Enable Firestore Database**
   - Go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" for development
   - Select a location for your database

4. **Get Web App Configuration**
   - Go to "Project settings" (gear icon)
   - Scroll down to "Your apps"
   - Click "Add app" and select "Web"
   - Register your app and copy the configuration

## Step 2: Environment Configuration

1. **Copy Environment Template**
   ```bash
   cp .env.example .env
   ```

2. **Update Firebase Configuration**
   Replace the placeholder values in `.env` with your actual Firebase config:
   ```env
   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your-actual-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-actual-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-actual-sender-id
   VITE_FIREBASE_APP_ID=your-actual-app-id
   VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id

   # Enable Firebase
   VITE_ENABLE_FIREBASE=true
   VITE_USE_MOCK_AUTH=false
   ```

## Step 3: Firestore Security Rules

Update your Firestore security rules to allow authenticated users to access their data:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to read user profiles (for faculty/admin features)
    match /users/{userId} {
      allow read: if request.auth != null;
    }
    
    // Attendance records
    match /attendance/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Marks records
    match /marks/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Fees records
    match /fees/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Results records
    match /results/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Other collections
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 4: Initialize Sample Data (Optional)

To populate your Firestore with sample data for testing:

1. **Create an initial admin user** (run this in browser console after Firebase is configured):
   ```javascript
   import { setupInitialAdmin } from './src/utils/firebaseSetup'
   
   setupInitialAdmin(
     'admin@college.edu',
     'admin123',
     'ADM001',
     'System',
     'Administrator'
   )
   ```

2. **Initialize collections structure**:
   ```javascript
   import { initializeFirestoreCollections } from './src/utils/firebaseSetup'
   initializeFirestoreCollections()
   ```

## Step 5: User Registration Flow

### For Students:
1. Students can register using the `/register` page
2. They need to provide:
   - Email address
   - Password
   - College ID
   - Personal information
   - Academic details (batch, semester, etc.)

### For Faculty:
1. Faculty can register using the `/register` page
2. They need to provide:
   - Email address
   - Password
   - Employee ID
   - Personal information
   - Professional details (designation, department, etc.)

### For Admins:
1. Admins should be created by existing admins or through the setup script
2. They have full access to manage users and system settings

## Step 6: Authentication Features

### Available Authentication Methods:
1. **Email/Password Login**: Traditional login with college ID and password
2. **Google Sign-In**: Quick login using Google account (if enabled)
3. **Password Reset**: Email-based password recovery

### User Roles:
- **Student**: Access to personal dashboard, attendance, marks, fees, results
- **Faculty**: Additional access to mark attendance, enter marks, view student data
- **Admin**: Full system access including user management and system configuration

## Step 7: Testing the Integration

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Test Registration**:
   - Go to `/register`
   - Create a test account
   - Verify the user appears in Firebase Authentication

3. **Test Login**:
   - Go to `/login`
   - Login with the created account
   - Verify access to the dashboard

4. **Test Google Sign-In** (if enabled):
   - Click "Sign in with Google" on login page
   - Complete Google authentication flow

## Step 8: Production Deployment

### Security Considerations:
1. **Update Firestore Rules**: Make them more restrictive for production
2. **Enable App Check**: Add additional security layer
3. **Configure CORS**: Set up proper CORS policies
4. **Environment Variables**: Ensure production environment variables are secure

### Firestore Production Rules Example:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // More restrictive rules for production
    match /users/{userId} {
      allow read: if request.auth != null && 
        (request.auth.uid == userId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'faculty']);
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Role-based access for other collections
    match /attendance/{document} {
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'faculty'];
      allow read: if request.auth != null && 
        resource.data.studentId == request.auth.uid;
    }
    
    // Similar patterns for other collections...
  }
}
```

## Troubleshooting

### Common Issues:

1. **Firebase not initialized**:
   - Check environment variables are set correctly
   - Verify Firebase project configuration

2. **Authentication errors**:
   - Check Firebase Authentication is enabled
   - Verify sign-in methods are configured

3. **Firestore permission errors**:
   - Review security rules
   - Check user authentication status

4. **Google Sign-In not working**:
   - Verify Google provider is enabled in Firebase
   - Check OAuth configuration

### Debug Mode:
Set `VITE_USE_MOCK_AUTH=true` in `.env` to fall back to mock authentication for debugging.

## Support

For additional help:
1. Check Firebase documentation: https://firebase.google.com/docs
2. Review Firebase console for error logs
3. Check browser console for client-side errors
4. Verify network requests in browser dev tools

## Migration from Mock to Firebase

The application is designed to seamlessly switch between mock authentication and Firebase:

1. **Development**: Use mock auth with `VITE_USE_MOCK_AUTH=true`
2. **Testing**: Use Firebase with test data
3. **Production**: Use Firebase with production security rules

The AuthContext automatically detects the configuration and uses the appropriate service.
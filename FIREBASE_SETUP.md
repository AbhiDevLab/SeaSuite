# Firebase Setup Guide

This guide will help you set up Firebase for the Cruise Ship Management System.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `cruise-ship-management`
4. Disable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Enable **Email/Password** sign-in method
4. Click "Save"

## Step 3: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Select **Start in production mode**
4. Choose a location (e.g., `us-central`)
5. Click "Enable"

## Step 4: Set Up Security Rules

In Firestore Database, go to **Rules** tab and paste the following:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to get user role
    function getUserRole() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isAuthenticated() && (request.auth.uid == userId || getUserRole() == 'admin');
    }
    
    // Catering Menu - Admin only write, all authenticated users can read
    match /cateringMenu/{itemId} {
      allow read: if isAuthenticated();
      allow write: if isAuthenticated() && getUserRole() == 'admin';
    }
    
    // Stationery Menu - Admin only write, all authenticated users can read
    match /stationeryMenu/{itemId} {
      allow read: if isAuthenticated();
      allow write: if isAuthenticated() && getUserRole() == 'admin';
    }
    
    // Catering Orders
    match /cateringOrders/{orderId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'head-cook', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'head-cook'];
    }
    
    // Stationery Orders
    match /stationeryOrders/{orderId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'supervisor', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'supervisor'];
    }
    
    // Movie Bookings
    match /movieBookings/{bookingId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'manager'];
    }
    
    // Salon Bookings
    match /salonBookings/{bookingId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'manager'];
    }
    
    // Fitness Bookings
    match /fitnessBookings/{bookingId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'manager'];
    }
    
    // Party Hall Bookings
    match /partyHallBookings/{bookingId} {
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.userId || 
        getUserRole() in ['admin', 'manager']
      );
      allow create: if isAuthenticated() && getUserRole() == 'voyager';
      allow update: if isAuthenticated() && getUserRole() in ['admin', 'manager'];
    }
  }
}
\`\`\`

## Step 5: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`)
4. Register your app with nickname: `cruise-ship-web`
5. Copy the Firebase configuration object

## Step 6: Configure Environment Variables

1. Create `.env.local` file in your project root
2. Copy values from `.env.example`
3. Paste your Firebase configuration values

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
\`\`\`

## Step 7: Add Authorized Domains

1. In Firebase Console, go to **Authentication** > **Settings** > **Authorized domains**
2. Add your deployment domains:
   - `localhost` (for development)
   - Your Vercel domain (e.g., `cruise-ship-management.vercel.app`)

## Step 8: Test the Connection

1. Run your development server: `npm run dev`
2. Try signing up with a test account
3. Check Firestore Database to see if user document was created
4. Check Authentication to see if user was registered

## Security Best Practices

1. **Never commit `.env.local`** to version control
2. **Use Firebase Security Rules** to protect data
3. **Enable App Check** for production (optional but recommended)
4. **Monitor usage** in Firebase Console
5. **Set up billing alerts** to avoid unexpected charges
6. **Regularly review security rules** and access patterns

## Troubleshooting

### Authentication Errors
- Check if Email/Password is enabled in Firebase Console
- Verify environment variables are correct
- Check browser console for detailed error messages

### Firestore Permission Denied
- Verify security rules are published
- Check if user is authenticated
- Verify user role is set correctly in Firestore

### Connection Issues
- Check if Firebase project is active
- Verify API key is correct
- Check network connectivity

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

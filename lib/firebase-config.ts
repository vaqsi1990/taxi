// Firebase Configuration
// Get your Web Client ID from Firebase Console > Authentication > Sign-in method > Google

export const FIREBASE_CONFIG = {
  // Your Firebase project ID
  projectId: "taxi-4a271",
  
  // Google OAuth Web Client ID
  // Get this from: Firebase Console > Authentication > Sign-in method > Google
  // Or: Google Cloud Console > APIs & Services > Credentials > OAuth 2.0 Client IDs
  googleWebClientId:
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
    "YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com",
};

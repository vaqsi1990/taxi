import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// Your Firebase configuration
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyAHMnPB0_MKuy8mIEe2adkAW_P7sNRiZis",
  authDomain: "taxi-4a271.firebaseapp.com",
  projectId: "taxi-4a271",
  storageBucket: "taxi-4a271.firebasestorage.app",
  messagingSenderId: "919419332208",
  appId: "1:919419332208:android:b2022aa79726119ddaf6b5",
};

// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Auth
// For Expo, we use getAuth which works with Expo Go
const auth: Auth = getAuth(app);

// Initialize Firestore
const db: Firestore = getFirestore(app);

export { auth, db };
export default app;

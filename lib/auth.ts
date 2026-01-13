import {
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export type UserRole = "passenger" | "driver";

// Google OAuth - This function should be called from a component that uses useAuthRequest hook
// See components/Oath.tsx for the implementation
export const handleGoogleSignInResult = async (
  idToken: string,
  role: UserRole = "passenger"
) => {
  try {
    if (!idToken) {
      throw new Error("No Google ID token received");
    }

    const credential = GoogleAuthProvider.credential(idToken);
    const authResult = await signInWithCredential(auth, credential);

    // Check if user document exists, if not create it
    const userRef = doc(db, "users", authResult.user.uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      // New user - create document with role
      const userData = {
        role,
        name: authResult.user.displayName || "",
        email: authResult.user.email || "",
        createdAt: new Date().toISOString(),
      };
      await setDoc(userRef, userData);
    }

    return {
      success: true,
      user: authResult.user,
    };
  } catch (error: any) {
    console.error("Google OAuth Error:", error);
    return {
      success: false,
      message: error.message ?? "Google sign-in failed",
    };
  }
};

// Email/Password Sign In
export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return {
      success: true,
      user: result.user,
    };
  } catch (error: any) {
    console.error("Email sign-in error:", error);

    // Handle specific Firebase error codes
    let message = "Failed to sign in";
    switch (error.code) {
      case "auth/user-not-found":
        message = "No account found with this email";
        break;
      case "auth/wrong-password":
        message = "Incorrect password";
        break;
      case "auth/invalid-email":
        message = "Invalid email address";
        break;
      case "auth/user-disabled":
        message = "This account has been disabled";
        break;
      case "auth/too-many-requests":
        message = "Too many failed attempts. Please try again later";
        break;
      default:
        message = error.message || "Failed to sign in";
    }

    return {
      success: false,
      message,
    };
  }
};

// Email/Password Sign Up
export const signUpWithEmail = async (
  email: string,
  password: string,
  displayName?: string,
  role: UserRole = "passenger"
) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // Update display name if provided
    if (displayName && result.user) {
      await updateProfile(result.user, { displayName });
    }

    // Save user data to Firestore
    const userData = {
      role,
      name: displayName || "",
      email: email,
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, "users", result.user.uid), userData);

    return {
      success: true,
      user: result.user,
    };
  } catch (error: any) {
    console.error("Email sign-up error:", error);

    let message = "Failed to create account";
    switch (error.code) {
      case "auth/email-already-in-use":
        message = "An account with this email already exists";
        break;
      case "auth/invalid-email":
        message = "Invalid email address";
        break;
      case "auth/weak-password":
        message = "Password is too weak";
        break;
      default:
        message = error.message || "Failed to create account";
    }

    return {
      success: false,
      message,
    };
  }
};

export const signOut = async () => {
  await firebaseSignOut(auth);
};

import {
  browserLocalPersistence,
  browserSessionPersistence,
  ConfirmationResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  RecaptchaVerifier,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  type User,
} from "firebase/auth";
import { firebaseAuth } from "@/lib/firebase/config";

let recaptchaVerifier: RecaptchaVerifier | null = null;

async function applyPersistence(rememberMe: boolean) {
  if (!firebaseAuth) {
    throw new Error("Firebase Authentication is not configured. Add your keys to .env.local.");
  }

  await setPersistence(
    firebaseAuth,
    rememberMe ? browserLocalPersistence : browserSessionPersistence
  );
}

export async function loginWithEmail(email: string, password: string, rememberMe: boolean) {
  await applyPersistence(rememberMe);

  if (!firebaseAuth) {
    throw new Error("Firebase Authentication is not configured.");
  }

  return signInWithEmailAndPassword(firebaseAuth, email, password);
}

export async function signupWithEmail(email: string, password: string, rememberMe: boolean) {
  await applyPersistence(rememberMe);

  if (!firebaseAuth) {
    throw new Error("Firebase Authentication is not configured.");
  }

  const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
  await sendEmailVerification(credential.user);
  return credential;
}

export async function loginWithGoogle() {
  if (!firebaseAuth) {
    throw new Error("Firebase Authentication is not configured.");
  }

  const provider = new GoogleAuthProvider();
  return signInWithPopup(firebaseAuth, provider);
}

export async function sendOtp(phoneNumber: string, containerId: string) {
  if (!firebaseAuth || typeof window === "undefined") {
    throw new Error("Phone OTP login requires client-side Firebase Auth configuration.");
  }

  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
  }

  recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, containerId, {
    size: "invisible",
  });

  return signInWithPhoneNumber(firebaseAuth, phoneNumber, recaptchaVerifier);
}

export async function verifyOtp(confirmation: ConfirmationResult, code: string) {
  return confirmation.confirm(code);
}

export async function forgotPassword(email: string) {
  if (!firebaseAuth) {
    throw new Error("Firebase Authentication is not configured.");
  }

  return sendPasswordResetEmail(firebaseAuth, email);
}

export async function resendVerificationEmail(user: User) {
  return sendEmailVerification(user);
}

export function subscribeToAuthState(callback: (user: User | null) => void) {
  if (!firebaseAuth) {
    callback(null);
    return () => undefined;
  }

  return onAuthStateChanged(firebaseAuth, callback);
}

export async function logoutUser() {
  if (!firebaseAuth) {
    return;
  }

  await signOut(firebaseAuth);
}

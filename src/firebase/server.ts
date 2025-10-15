
import { initializeApp, getApps, getApp, cert, App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// This is a server-side only file.
// It is used by server actions to interact with Firebase services.

function getFirebaseAdminApp(): App {
  if (getApps().length > 0) {
    return getApp();
  }

  // First, try to initialize with default credentials (ideal for App Hosting)
  try {
    return initializeApp();
  } catch (e: any) {
    console.info("Default initialization failed, falling back to service account.", e.message);
  }

  // Fallback to service account for local development
  const serviceAccountEnv = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountEnv) {
    throw new Error(
      'FIREBASE_SERVICE_ACCOUNT environment variable is not set. This is required for local server-side Firebase admin operations.'
    );
  }

  try {
    const serviceAccount = JSON.parse(serviceAccountEnv);
    return initializeApp({
      credential: cert(serviceAccount),
    });
  } catch (e: any) {
    console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT or initialize app with it.", e);
    throw new Error("Could not initialize Firebase Admin SDK. Please check your FIREBASE_SERVICE_ACCOUNT environment variable.");
  }
}

export function initializeFirebase() {
  const app = getFirebaseAdminApp();
  return {
    app,
    auth: getAuth(app),
    firestore: getFirestore(app),
  };
}

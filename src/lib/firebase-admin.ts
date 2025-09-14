
import { initializeApp, getApps, App, cert, ServiceAccount } from 'firebase-admin/app';

let adminApp: App;

/**
 * Initializes and returns the Firebase Admin App instance, ensuring it is a singleton.
 * This function is the single source of truth for the admin app throughout the server-side of the application.
 */
export function getAdminApp(): App {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const serviceAccountEnv = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountEnv) {
    console.error('FIREBASE_SERVICE_ACCOUNT environment variable is not set.');
    throw new Error('Firebase Admin SDK initialization failed: Service account credentials are missing.');
  }

  try {
    const serviceAccount: ServiceAccount = JSON.parse(serviceAccountEnv);
    adminApp = initializeApp({
      credential: cert(serviceAccount),
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
    });
    return adminApp;
  } catch (error) {
    console.error('Failed to parse or initialize Firebase Admin SDK with service account credentials:', error);
    throw new Error('Firebase Admin SDK initialization failed due to invalid credentials.');
  }
}

/**
 * Firebase Firestore & Authentication Service Configuration
 * Mahatma Basweshwar Junior College (MBJC) Management Portal
 * 
 * When DEMO_MODE=true (default for local test & offline evaluation), 
 * the portal uses the C# ASP.NET Core REST API or local storage.
 * To connect a live Firebase Project, populate the environment variables below.
 */

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const firebaseConfig: FirebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDEMO_MBJC_COLLEGE_KEY_DEVNANDRA",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "mbjc-junior-college.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "mbjc-junior-college-devnandra",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "mbjc-junior-college.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1029384756",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1029384756:web:a94730devnandra"
};

export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  STUDENTS: 'students',
  TEACHERS: 'teachers',
  CLASSES: 'classes',
  SUBJECTS: 'subjects',
  ATTENDANCE: 'attendance',
  EXAMINATIONS: 'examinations',
  RESULTS: 'results',
  FEES: 'fees',
  FEE_TRANSACTIONS: 'feeTransactions',
  TIMETABLES: 'timetables',
  NOTICES: 'notices',
  SETTINGS: 'settings'
} as const;

export const isFirebaseConfigured = (): boolean => {
  return Boolean(
    import.meta.env.VITE_FIREBASE_API_KEY &&
    !import.meta.env.VITE_FIREBASE_API_KEY.includes("DEMO")
  );
};

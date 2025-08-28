import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDLRnw4LDte-0IIhFO8Tdq8OGTI_OQxJTU",
  authDomain: "partscommerce-6f394.firebaseapp.com",
  projectId: "partscommerce-6f394",
  storageBucket: "partscommerce-6f394.firebasestorage.app",
  messagingSenderId: "72789419883",
  appId: "1:72789419883:web:7d2994d7c2e24bdeeb0e2e",
  measurementId: "G-2F68WTGY5S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
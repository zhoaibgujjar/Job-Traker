// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3RL9vU8rGmg0cm_CGA4v-Qza4STWuCm8",
  authDomain: "jobportal-289a2.firebaseapp.com",
  projectId: "jobportal-289a2",
  storageBucket: "jobportal-289a2.firebasestorage.app",
  messagingSenderId: "53430674138",
  appId: "1:53430674138:web:e88b98febb98bfb04efbe3",
  measurementId: "G-8NQH9DZQL9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics =
  typeof window !== "undefined" ? getAnalytics(app) : null;
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;
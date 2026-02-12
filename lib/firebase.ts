import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCKwbmAPxoMCISywa3xlKh_LBBGrMhs2wo",
  authDomain: "foam-19e72.firebaseapp.com",
  projectId: "foam-19e72",
  storageBucket: "foam-19e72.firebasestorage.app",
  messagingSenderId: "47055690874",
  appId: "1:47055690874:web:e2896319d9c58593ba2fc3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
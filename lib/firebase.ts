import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // We might keep this for now or remove if fully migrated
import { getDataConnect, connectDataConnectEmulator } from "firebase/data-connect";
import { connectorConfig } from "@dataconnect/generated";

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
export const db = getFirestore(app); // Legacy support until full migration
export const googleProvider = new GoogleAuthProvider();

export const dataConnect = getDataConnect(app, connectorConfig);

// Connect to emulator if in dev mode - optional/configurable
if (location.hostname === "localhost") {
  // connectDataConnectEmulator(dataConnect, "localhost", 9399); // Uncomment to use emulator
}
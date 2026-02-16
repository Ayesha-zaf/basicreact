import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIZA9SSTcjVhGpPH3GwaasHJ07LxNbdV0",
  authDomain: "chatapp-c33db.firebaseapp.com",
  projectId: "chatapp-c33db",
  storageBucket: "chatapp-c33db.firebasestorage.app",
  messagingSenderId: "1024182818654",
  appId: "1:1024182818654:web:69d4cff9a27f0bd898a1cf"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

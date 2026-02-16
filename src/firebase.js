import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJ0uI3nvJv4qfGfNxQ3VSMmaETZMVhzeU",
  authDomain: "reactproject-72635.firebaseapp.com",
  projectId: "reactproject-72635",
  storageBucket: "reactproject-72635.firebasestorage.app",
  messagingSenderId: "243905034767",
  appId: "1:243905034767:web:baa8ee4b27f47eb0b9017a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

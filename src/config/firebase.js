
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCXplQ7pwBzMD1gY2HoGV8G1HGEGHyjsVs",
  authDomain: "minihackhton.firebaseapp.com",
  projectId: "minihackhton",
  storageBucket: "minihackhton.firebasestorage.app",
  messagingSenderId: "975001929960",
  appId: "1:975001929960:web:e1a4338ad0237c8ff3e15d",
  measurementId: "G-HE2S8GX5EN",
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

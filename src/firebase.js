import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAqNjCoFY52UKAYvXA-Y19BdjBMbLYrZxc",
  authDomain: "netflix-clone-c7fd3.firebaseapp.com",
  projectId: "netflix-clone-c7fd3",
  storageBucket: "netflix-clone-c7fd3.firebasestorage.app",
  messagingSenderId: "125293091772",
  appId: "1:125293091772:web:51c5dfeaa9edbda0e629b9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app)

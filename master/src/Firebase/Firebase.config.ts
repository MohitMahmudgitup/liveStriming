import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBt20sDZpG91Yxl5ODfVu5gBRVMD18Cwsc",
  authDomain: "ms-live-app.firebaseapp.com",
  projectId: "ms-live-app",
  storageBucket: "ms-live-app.firebasestorage.app",
  messagingSenderId: "31263496515",
  appId: "1:31263496515:web:96634a3196a4809c55b7f6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);
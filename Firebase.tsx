// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGey8QUm80QMgHuLD5V4-_QNUF14clac4",
  authDomain: "klinikuser-6cd92.firebaseapp.com",
  projectId: "klinikuser-6cd92",
  storageBucket: "klinikuser-6cd92.firebasestorage.app",
  messagingSenderId: "946398192002",
  appId: "1:946398192002:web:f83a2cc1c28169361f6f9b",
  measurementId: "G-08TRT9RS8M"
};  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
    
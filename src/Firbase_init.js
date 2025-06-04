// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDd1F0yDWRcsm0-ax8i-W6t4GlhfQABEhM",
  authDomain: "assignment-eleven-72c05.firebaseapp.com",
  projectId: "assignment-eleven-72c05",
  storageBucket: "assignment-eleven-72c05.firebasestorage.app",
  messagingSenderId: "1052668539666",
  appId: "1:1052668539666:web:9699231c5fae53732679cb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
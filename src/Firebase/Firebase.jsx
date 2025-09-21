// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCAtLNx40DDsNnJ14obe4ahtl1rmpaAptQ",
    authDomain: "social-portfolio-naveenbanwala.firebaseapp.com",
    projectId: "social-portfolio-naveenbanwala",
    storageBucket: "social-portfolio-naveenbanwala.firebasestorage.app",
    messagingSenderId: "67570415991",
    appId: "1:67570415991:web:af1f0ab2231f3b41ad8972"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export { auth };

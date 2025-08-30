// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJr3ra9RKZX8Yp1b-6cK8ICdxaqrNEnzM",
  authDomain: "interviewprep-c01b1.firebaseapp.com",
  projectId: "interviewprep-c01b1",
  storageBucket: "interviewprep-c01b1.firebasestorage.app",
  messagingSenderId: "305092435267",
  appId: "1:305092435267:web:c7a8f7dcd849652e5023f6",
  measurementId: "G-QHTFK5Y76Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
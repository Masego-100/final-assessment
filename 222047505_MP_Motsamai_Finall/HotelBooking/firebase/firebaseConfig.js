// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDgYjWBHHpKjz2ZQRC0y3rUNJL4YSgjfA4",
  authDomain: "section-a-hotel-booking.firebaseapp.com",
  projectId: "section-a-hotel-booking",
  storageBucket: "section-a-hotel-booking.firebasestorage.app",
  messagingSenderId: "457871420915",
  appId: "1:457871420915:web:51189cae1b39980ccd7686",
  measurementId: "G-R5L8K1K7HW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

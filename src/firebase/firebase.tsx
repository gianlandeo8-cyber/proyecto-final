import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  
  apiKey: "AIzaSyATNzAdh4Barx42MMPOkuwof-i1aFmRc7c",
  authDomain: "rapipollo-212fe.firebaseapp.com",
  projectId: "rapipollo-212fe",
  storageBucket: "rapipollo-212fe.firebasestorage.app",
  messagingSenderId: "571854609274",
  appId: "1:571854609274:web:6ee1e995b299f6b6cf14c3",
  measurementId: "G-5C21CL55TN"

};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };


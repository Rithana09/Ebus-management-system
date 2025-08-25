
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD0nfXpBrKRHUGTtRjTEztV0X87LXRwRQ8",
    authDomain: "buspredictionsystem.firebaseapp.com",
    projectId: "buspredictionsystem",
    storageBucket: "buspredictionsystem.firebasestorage.app",
    messagingSenderId: "1016740303894",
    appId: "1:1016740303894:web:2403008404779062e71137"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCUaaAhMJswqrlE4oYbUm39zdVAxIva7KI",
  authDomain: "netflix-portfolio-6a6e7.firebaseapp.com",
  projectId: "netflix-portfolio-6a6e7",
  storageBucket: "netflix-portfolio-6a6e7.firebasestorage.app",
  messagingSenderId: "810968680772",
  appId: "1:810968680772:web:850c5f5720a94c381faf11"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

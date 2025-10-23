import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJqINHHICb0sNxolcHAKpByc4YILEKHUE",
  authDomain: "myecom-e7616.firebaseapp.com",
  projectId: "myecom-e7616",
  storageBucket: "myecom-e7616.firebasestorage.app",
  messagingSenderId: "395489317184",
  appId: "1:395489317184:web:07eb6eec63d09f2fe5eaa5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const fireDB = getFirestore(app);
const auth = getAuth(app);

export { fireDB, auth }
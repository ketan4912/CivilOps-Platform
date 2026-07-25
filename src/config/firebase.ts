import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBAYDQmYy1SB0__ciOvQGnZJqqZicUdRpM",
  authDomain: "civil-engineer-project.firebaseapp.com",
  projectId: "civil-engineer-project",
  storageBucket: "civil-engineer-project.firebasestorage.app",
  messagingSenderId: "968646451391",
  appId: "1:968646451391:web:9f2b7900958f4f89bca60a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
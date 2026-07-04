import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA-SgRznmdw3QnWO0mOq1aZn4avGeSbIcc",
  authDomain: "still-footing-01b2m.firebaseapp.com",
  projectId: "still-footing-01b2m",
  storageBucket: "still-footing-01b2m.firebasestorage.app",
  messagingSenderId: "515646917066",
  appId: "1:515646917066:web:9544d5b897f11c054da733",
  databaseId: "ai-studio-taskscheduler-f3952b3b-6e87-4c1e-bea7-696dc0f03762"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPnDhWAAFT3RTXuLgQbv7unh8OlZv6Qew",
  authDomain: "tarefas-e18bf.firebaseapp.com",
  projectId: "tarefas-e18bf",
  storageBucket: "tarefas-e18bf.firebasestorage.app",
  messagingSenderId: "590881041091",
  appId: "1:590881041091:web:ae4a03fdc40b49997c1076"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp);

export { db };
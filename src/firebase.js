import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBVQ6zF-dz1up4NWQraDj8CTir3EoXaMsg",
  authDomain: "loxt-fda5e.firebaseapp.com",
  projectId: "loxt-fda5e",
  storageBucket: "loxt-fda5e.firebasestorage.app",
  messagingSenderId: "511330670952",
  appId: "1:511330670952:web:a7252e278375fe5fc71edd",
  measurementId: "G-K8W1X3KWV0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
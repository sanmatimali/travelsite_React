import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAE_9crYJBP48XkBI6urkewiOMES4KtxkM",
  authDomain: "travel-react-site.firebaseapp.com",
  projectId: "travel-react-site",
  storageBucket: "travel-react-site.firebasestorage.app",
  messagingSenderId: "762904747547",
  appId: "1:762904747547:web:9ed394d834534836f9a2be",
  measurementId: "G-PQC64PEM65"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);

console.log("Firebase connected:", app.name);

// ⭐⭐ VERY IMPORTANT ⭐⭐
export default app;

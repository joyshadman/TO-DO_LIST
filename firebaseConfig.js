// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyANGgWZs53EKtCyFfFbi3t1r0WzNzCYh0U",
  authDomain: "to-do-list-31e66.firebaseapp.com",
  databaseURL: "https://to-do-list-31e66-default-rtdb.firebaseio.com",
  projectId: "to-do-list-31e66",
  storageBucket: "to-do-list-31e66.firebasestorage.app",
  messagingSenderId: "188926274546",
  appId: "1:188926274546:web:9b23d60315240790a0d96b",
  measurementId: "G-XLCWTWP5P7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig; 
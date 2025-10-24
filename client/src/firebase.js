// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDQjp-7HEzz4s2DOondqBwuDg4f7in3zpg",
  authDomain: "vault-fc3ae.firebaseapp.com",
  projectId: "vault-fc3ae",
  storageBucket: "vault-fc3ae.appspot.com",
  messagingSenderId: "1062112431142",
  appId: "1:1062112431142:web:acbab8dd7ae3073bbdeae7",
  measurementId: "G-QC8463226F"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

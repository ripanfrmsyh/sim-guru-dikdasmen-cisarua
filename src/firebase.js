import { initializeApp } from "firebase/app";
// 1. Mengimpor modul database Firestore
import { getFirestore } from "firebase/firestore";

// Konfigurasi Firebase asli milik proyek SIM Guru kamu
const firebaseConfig = {
  apiKey: "AIzaSyATM1BuShM--E9ySH1xbdBgRO4yW7GLpYY",
  authDomain: "sim-guru-dikdasmen-cisarua.firebaseapp.com",
  projectId: "sim-guru-dikdasmen-cisarua",
  storageBucket: "sim-guru-dikdasmen-cisarua.firebasestorage.app",
  messagingSenderId: "362447692710",
  appId: "1:362447692710:web:05a316a6085329o094a5d6"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// 2. Inisialisasi Firestore Database dan diexport dengan nama variabel 'db'
export const db = getFirestore(app);

export default app;
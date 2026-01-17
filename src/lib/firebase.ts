
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDqGaTUhmCDpC_2G3DNufzs5DVlMP88Tq8",
    authDomain: "control-de-meciones.firebaseapp.com",
    projectId: "control-de-meciones",
    storageBucket: "control-de-meciones.firebasestorage.app",
    messagingSenderId: "8797666032",
    appId: "1:8797666032:web:def95285289c13e024a035"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

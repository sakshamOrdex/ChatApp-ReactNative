import { initializeApp } from "firebase/app";
// import { initializeAuth, getAuth } from "firebase/auth";
import { initializeAuth, getAuth } from 'firebase/auth';
import { getFirestore, collection } from 'firebase/firestore'
import AsyncStorage from '@react-native-async-storage/async-storage';


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC7Rlvhxzn0PxbXyUGrTSYW4dg_SARGfEI",
    authDomain: "chatbook-5c8e0.firebaseapp.com",
    projectId: "chatbook-5c8e0",
    storageBucket: "chatbook-5c8e0.firebasestorage.app",
    messagingSenderId: "358776132760",
    appId: "1:358776132760:web:756176d379ccb3347e6ced"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    // persistence: getReactNativePersistence(AsyncStorage)
});

// export const auth = getAuth(app);

export const db = getFirestore(app);

export const usersRef = collection(db, 'users')
export const RoomsRef = collection(db, 'rooms')


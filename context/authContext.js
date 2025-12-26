import { createContext, useContext, useEffect, useState } from "react";
import {
    onAuthStateChanged, createUserWithEmailAndPassword,
    signInWithEmailAndPassword, signOut
} from 'firebase/auth'
import { auth, db } from '../firebaseConfig'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(undefined);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            if (user) {
                setIsAuthenticated(true);
                setUser(user);
            } else {
                setIsAuthenticated(false);
                setUser(null);
            }
        });

        return unsub;
    }, [])


    const login = async ({ email, password }) => {
        try {
            const response = await signInWithEmailAndPassword(auth, email, password);
            return { success: true, data: response?.user };
        } catch (e) {
            return { success: false, msg: e.message };
        }
    }

    const register = async ({ email, password, username, profileUrl }) => {
        try {
            const response = await createUserWithEmailAndPassword(auth, email, password);
            console.log('register');

            // setUser(response?.user);
            // setIsAuthenticated(true);

            await setDoc(doc(db, "users", response?.user?.uid), {
                username,
                profileUrl,
                userId: response?.user?.uid
            });
            return { success: true, data: response?.user };
        } catch (e) {
            console.log("ERROR CODE:", e.code);
            console.log("ERROR MSG:", e.message);
            return { success: false, msg: e.message };
        }
    }

    const logout = async () => {
        try {
            await signOut(auth);
            return { success: true };
        } catch (e) {
            return { success: false, msg: e.message };
        }
    }

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, login, register, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const value = useContext(AuthContext);

    if (!value) {
        throw new Error('Must be wrap inside AuthContext')
    }

    return value;
}
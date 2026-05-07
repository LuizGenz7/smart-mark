// Firebase core
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import Constants from "expo-constants"



const firebasConfig = {
  apiKey: Constants.expoConfig.extra.FB_API_KEY,
  authDomain: Constants.expoConfig.extra.FB_AUTH_DOMAIN,
  projectId: Constants.expoConfig.extra.FB_PROJECT_ID,
  storageBucket: Constants.expoConfig.extra.FB_STORAGE_BUCKET,
  messagingSenderId: Constants.expoConfig.extra.FB_MESSAGING_SENDER_ID,
  appId: Constants.expoConfig.extra.FB_APP_ID,
  measurementId: Constants.expoConfig.extra.FB_MEASUREMENT_ID
};


const firebaseConfig = {
  apiKey: "AIzaSyCNbGNyMcKkoci3bO8AV6WA_WU4PYBLKpM",
  authDomain: "testing-2f80b.firebaseapp.com",
  projectId: "testing-2f80b",
  storageBucket: "testing-2f80b.firebasestorage.app",
  messagingSenderId: "1026082238888",
  appId: "1:1026082238888:web:98c7073345f52bf95fed9d"
};

// ✅ Prevent multiple instances (important in Expo fast refresh)
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore(app);
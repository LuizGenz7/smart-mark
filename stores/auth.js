import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as WebBrowser from "expo-web-browser";
WebBrowser.maybeCompleteAuthSession();

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
  runTransaction,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import { auth, db } from "@/services/firebase";
import { fetchUser } from "@/utils/fetchUser";

/* ===============================
   HELPERS
=============================== */
const pad = (n) => String(n).padStart(2, "0");

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const getFormattedDate = () => {
  const d = new Date();
  return `${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

/* ===============================
   STORE
=============================== */
const useAuth = create((set, get) => ({
  user: null,
  userProfile: null,
  loading: false,
  initialized: false,
  error: null,

  /* ===============================
     ERROR HANDLING
  =============================== */
  setError: (message) => set({ error: message }),
  clearError: () => set({ error: null }),

  /* ===============================
     INIT
  =============================== */
  init: async () => {
    try {
      const stored = await AsyncStorage.getItem("user");

      if (stored) {
        set({ user: JSON.parse(stored) });
      }
    } catch (e) {
      set({ error: e.message });
    } finally {
      setTimeout(() => {
        set({ initialized: true });
      }, 5000); // 4 seconds delay
    }
  },

  /* ===============================
     SIGNUP
  =============================== */
  signup: async (
    name,
    email,
    password,
    schoolId,
    classId,
    signupCode
  ) => {
    try {
      set({ loading: true, error: null });

      if (!name || !email || !password || !schoolId || !classId || !signupCode) {
        throw new Error("All fields are required");
      }

      const classSnap = await getDoc(
        doc(db, "schools", schoolId, "classes", classId)
      );
      if (!classSnap.exists()) throw new Error("Class not found");

      const schoolSnap = await getDoc(doc(db, "schools", schoolId));
      if (!schoolSnap.exists()) throw new Error("School not found");

      const schoolName = schoolSnap.data().name || "Unknown";

      const codeRef = doc(
        db,
        "schools",
        schoolId,
        "signupCodes",
        signupCode.trim()
      );

      const codeSnap = await getDoc(codeRef);
      if (!codeSnap.exists()) throw new Error("Invalid signup code");
      if (codeSnap.data().used) throw new Error("Code already used");

      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      let role = "teacher";

      await runTransaction(db, async (tx) => {
        const snap = await tx.get(codeRef);

        if (!snap.exists()) throw new Error("Invalid code");
        if (snap.data().used) throw new Error("Code already used");

        role = snap.data().role || "teacher";

        tx.update(codeRef, {
          used: true,
          usedBy: name,
          usedById: user.uid,
          usedAt: getFormattedDate(),
        });
      });

      // AFTER transaction completes
      const schoolRef = doc(db, "schools", schoolId);


      if (schoolSnap.exists()) {
        const codes = schoolSnap.data().signupCodes || [];

        const updatedCodes = codes.map((c) =>
          c.id === codeRef.id
            ? {
              ...c,
              used: true,
              usedBy: name,
              usedById: user.uid,
              usedAt: getFormattedDate(),
            }
            : c
        );


        await updateDoc(schoolRef, {
          signupCodes: updatedCodes,
        });
      }


      const profile = {
        uid: user.uid,
        name,
        email,
        role,
        schoolId,
        schoolName,
        classId,
        createdAt: serverTimestamp(),
      };

      const snap = await getDoc(schoolRef);

      if (!snap.exists()) return;

      const existingTeachers = snap.data().teachers || [];

      // prevent duplicates
      const alreadyExists = existingTeachers.some(
        (t) => t.id === user.uid
      );


      if (!alreadyExists) {
        const newTeacher = {
          uid: user.uid,
          name,
          email,
          classId,
        };



        await updateDoc(schoolRef, {
          teachers: [...existingTeachers, newTeacher]
        });
      }

      await setDoc(doc(db, "users", user.uid), profile);

      set({ loading: false, user: profile });

      return profile;
    } catch (e) {

      set({ loading: false, error: e.message });
      throw e;
    }
  },

  resetPass: async (email) => {
    try {
      set({ loading: true, error: null });
      await sendPasswordResetEmail(auth, email);
      set({ loading: false});
      return 'Reset link has been sent';
    } catch (error) {
      set({ loading: false, error: error.message });
      throw error;

    }
  },
  /* ===============================
     LOGIN
  =============================== */
  login: async (email, password) => {
    try {
      set({ loading: true, error: null });

      const { user } = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const preferred = await fetchUser(user.uid);

      await AsyncStorage.setItem("user", JSON.stringify(preferred));

      set({ user: preferred, loading: false });

      return preferred;
    } catch (e) {

      set({ loading: false, error: e.message });
      throw e;
    }
  },

  /* ===============================
     LOGOUT
  =============================== */
  logout: async () => {
    try {
      set({ loading: true, error: null });

      await AsyncStorage.removeItem("user");
      await signOut(auth);

      set({ user: null, userProfile: null, loading: false });
    } catch (e) {

      set({ loading: false, error: e.message });
    }
  },

  /* ===============================
     GET CLASSES (FIXED ONLY)
  =============================== */
  getSchoolClasses: async (schoolId) => {
    try {
      if (!schoolId) {

        return [];
      }

      const schoolRef = doc(db, "schools", schoolId);
      const schoolDoc = await getDoc(schoolRef);

      if (!schoolDoc.exists()) {

        return [];
      }
      const classesRef = doc(db, "schools", schoolId);
      const snap = await getDoc(classesRef);


      return snap.data().classes || [];
    } catch (error) {
      if (error.code === "permission-denied") {
      }

      return [];
    }
  },

  /* ===============================
     AUTH LISTENER
  =============================== */
  watchAuth: () => {
    return onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          const preferred = await fetchUser(user.uid);
          await AsyncStorage.setItem("user", JSON.stringify(preferred));
          set({ user: preferred });
        } else {
          await AsyncStorage.removeItem("user");
          set({ user: null });
        }
      } catch (e) {
        set({ error: 'Checking sign-in status…' });
      }
    });
  },
}));

export default useAuth;


import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CLASSES_CACHE_KEY = "classes-cache";

const useClasses = create(
  persist(
    (set, get) => {
      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(CLASSES_CACHE_KEY);
            return data ? JSON.parse(data) : [];
          } catch {
            return [];
          }
        },
        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              CLASSES_CACHE_KEY,
              JSON.stringify(data)
            );
          } catch {}
        },
      };

      const syncCache = async () => {
        const { classes } = get();
        await cache.set(classes);
      };

      return {
        classes: [],
        loading: false,
        error: null,
        unsubscribe: null,

        /* ================= LOAD CACHE ================= */
        loadCached: async () => {
          const cached = await cache.get();
          set({ classes: cached });
          return cached;
        },

        /* ================= LISTEN REALTIME ================= */
        listenToClasses: async (schoolId, status) => {
          try {
            if (!schoolId) return;

            // stop old listener
            const prev = get().unsubscribe;
            if (typeof prev === "function") prev();

            set({ unsubscribe: null, loading: true });

            // hydrate cache first
            const cached = await cache.get();
            if (cached.length) {
              set({ classes: cached, loading: false });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const schoolRef = doc(db, "schools", schoolId);

            const unsubscribe = onSnapshot(
              schoolRef,
              async (snap) => {
                if (!snap.exists()) return;

                const data = snap.data();
                const classes = data.classes || [];

                set({
                  classes,
                  loading: false,
                  error: null,
                });

                await cache.set(classes);
              },
              async (error) => {
                const cached = await cache.get();

                set({
                  classes: cached,
                  loading: false,
                  error: "Realtime failed, using cache",
                });
              }
            );

            set({ unsubscribe });
          } catch (err) {
            const cached = await cache.get();
            set({
              classes: cached,
              loading: false,
              error: err.message,
            });
          }
        },

        /* ================= STOP ================= */
        stopListening: () => {
          const unsub = get().unsubscribe;
          if (typeof unsub === "function") unsub();
          set({ unsubscribe: null });
        },

        /* ================= ADD CLASS ================= */
        addClass: async (schoolId, name) => {
          try {
            if (!schoolId || !name) return;

            const classObj = {
              id: name,
              name,
              createdAt: serverTimestamp(),
            };

            // 1️⃣ subcollection
            await setDoc(
              doc(db, "schools", schoolId, "classes", name),
              classObj
            );

            // 2️⃣ update array
            const schoolRef = doc(db, "schools", schoolId);
            const snap = await getDoc(schoolRef);

            if (!snap.exists()) return;

            const existing = snap.data().classes || [];

            const exists = existing.some((c) => c.id === name);

            if (!exists) {
              await updateDoc(schoolRef, {
                classes: [...existing, { id: name, name }],
              });
            }

          } catch (err) {
            set({ error: err.message });
          }
        },

        /* ================= DELETE CLASS ================= */
        deleteClass: async (schoolId, classId) => {
          try {
            if (!schoolId || !classId) return;

            // 1️⃣ subcollection
            await deleteDoc(
              doc(db, "schools", schoolId, "classes", classId)
            );

            // 2️⃣ array update
            const schoolRef = doc(db, "schools", schoolId);
            const snap = await getDoc(schoolRef);

            if (!snap.exists()) return;

            const existing = snap.data().classes || [];

            const updated = existing.filter((c) => c.id !== classId);

            await updateDoc(schoolRef, {
              classes: updated,
            });

          } catch (err) {
            set({ error: err.message });
          }
        },
      };
    },
    {
      name: "classes-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useClasses;
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/services/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TERM_CACHE_KEY = "term-cache";

const useTerm = create(
  persist(
    (set, get) => {
      const validateProfile = (profile) => {
        if (!profile?.schoolId) {
          throw new Error("Missing profile data (schoolId)");
        }
      };

      /* ================= CACHE ================= */
      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(TERM_CACHE_KEY);
            return data ? JSON.parse(data) : null;
          } catch {
            return null;
          }
        },

        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              TERM_CACHE_KEY,
              JSON.stringify(data)
            );
          } catch {}
        },
      };

      return {
        /* ================= STATE ================= */
        activeTerm: null,
        loading: false,
        error: null,
        unsubscribe: null,

        /* ================= HYDRATE CACHE ================= */
        useCachedTerm: async () => {
          set({ loading: true });

          const cached = await cache.get();

          set({
            activeTerm: cached,
            loading: false,
            error: null,
          });

          return cached;
        },

        /* ================= LISTENER ================= */
        listenToTerm: async (profile, status = true) => {
          try {
            validateProfile(profile);

            const prev = get().unsubscribe;
            if (typeof prev === "function") prev();

            set({ unsubscribe: null, loading: true });

            const cached = await cache.get();

            if (cached) {
              set({
                activeTerm: cached,
                loading: false,
              });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const termRef = doc(
              db,
              "schools",
              profile.schoolId,
              "config",
              "activeTerm"
            );

            const unsubscribe = onSnapshot(
              termRef,
              async (snap) => {
                if (!snap.exists()) {
                  set({
                    activeTerm: null,
                    loading: false,
                    error: null,
                  });

                  await cache.set(null);
                  return;
                }

                const data = snap.data();

                set({
                  activeTerm: data,
                  loading: false,
                  error: null,
                });

                await cache.set(data);
              },
              async () => {
                const cached = await cache.get();

                set({
                  activeTerm: cached,
                  loading: false,
                  error: "Realtime failed, using cache",
                });
              }
            );

            set({ unsubscribe });
          } catch (error) {
            const cached = await cache.get();

            set({
              activeTerm: cached,
              loading: false,
              error: error.message,
            });
          }
        },

        /* ================= SET ACTIVE TERM ================= */
        setActiveTerm: async (schoolId, termObj) => {
          try {
            if (!schoolId || !termObj?.id) return;

            const activeRef = doc(
              db,
              "schools",
              schoolId,
              "config",
              "activeTerm"
            );

            const snap = await getDoc(activeRef);

            if (snap.exists()) {
              await get().endActiveTerm(schoolId);
            }

            await setDoc(
              activeRef,
              {
                ...termObj,
                createdAt: serverTimestamp(),
              },
              { merge: true }
            );
          } catch (err) {
            set({ error: err.message });
          }
        },

        /* ================= END TERM ================= */
        endActiveTerm: async (schoolId) => {
          try {
            if (!schoolId) return;

            const activeRef = doc(
              db,
              "schools",
              schoolId,
              "config",
              "activeTerm"
            );

            const endedRef = doc(
              db,
              "schools",
              schoolId,
              "config",
              "endedTerms"
            );

            const activeSnap = await getDoc(activeRef);
            if (!activeSnap.exists()) return;

            const activeTerm = activeSnap.data();
            if (!activeTerm?.id) return;

            const endedSnap = await getDoc(endedRef);

            const existing = endedSnap.exists()
              ? endedSnap.data().terms || []
              : [];

            const exists = existing.some(
              (t) => t.id === activeTerm.id
            );

            let updated = existing;

            if (!exists) {
              updated = [{ ...activeTerm }, ...existing];
            }

            await setDoc(
              endedRef,
              { terms: updated },
              { merge: true }
            );

            await deleteDoc(activeRef);
          } catch (err) {
            set({ error: err.message });
          }
        },

        /* ================= STOP ================= */
        stopListening: () => {
          const unsub = get().unsubscribe;

          if (typeof unsub === "function") {
            try {
              unsub();
            } catch {}
          }

          set({ unsubscribe: null });
        },
      };
    },
    {
      name: "term-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTerm;
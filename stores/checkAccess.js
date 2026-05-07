import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { doc, onSnapshot, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { compareDates } from "@/utils/dateDifference";
import { db } from "@/services/firebase";

const ACCESS_CACHE_KEY = "access-cache";

const useAccessStore = create(
  persist(
    (set, get) => {
      const validateProfile = (profile) => {
        if (!profile?.schoolId) {
          throw new Error("Missing profile data (schoolId)");
        }
      };

      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(ACCESS_CACHE_KEY);
            return data ? JSON.parse(data) : null;
          } catch {
            return null;
          }
        },
        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              ACCESS_CACHE_KEY,
              JSON.stringify(data)
            );
          } catch {}
        },
      };

      const computeAccess = (data) => {
        const today = new Date()
          .toISOString()
          .split("T")[0]
          .split("-")
          .reverse()
          .join("-");

        const dueDate = (data?.paymentDue).split("-").reverse().join("-");

        const overdue = compareDates(dueDate, today);
        
        return {
          isOverdue: overdue,
          isDeactivated: data?.isDeactivated ?? false,
        };
      };

      return {
        isOverdue: null,
        isDeactivated: null,
        loading: false,
        error: null,
        unsubscribe: null,

        // 🔥 HYDRATE FROM CACHE
        useCachedAccess: async () => {
          set({ loading: true });

          const cached = await cache.get();

          if (cached) {
            set({
              ...cached,
              loading: false,
              error: null,
            });
          } else {
            set({ loading: false });
          }

          return cached;
        },

        // 🔥 REALTIME LISTENER (SOURCE OF TRUTH)
        listenToAccess: async (profile, status) => {
          try {
            validateProfile(profile);

            // stop old listener
            const prev = get().unsubscribe;
            if (typeof prev === "function") prev();

            set({ unsubscribe: null, loading: true });

            // hydrate instantly
            const cached = await cache.get();
            if (cached) {
              set({ ...cached, loading: false });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const ref = doc(db, "schools", profile.schoolId);

            const unsubscribe = onSnapshot(
              ref,
              async (snap) => {
                if (!snap.exists()) return;

                const data = snap.data();

                const result = computeAccess(data);

                set({
                  ...result,
                  loading: false,
                  error: null,
                });

                // 🔥 keep cache synced
                await cache.set(result);
              },
              async () => {
                const cached = await cache.get();

                set({
                  ...(cached || {}),
                  loading: false,
                  error: "Realtime failed, using cache",
                });
              }
            );

            set({ unsubscribe });
          } catch (error) {
            const cached = await cache.get();

            set({
              ...(cached || {}),
              loading: false,
              error: error.message,
            });
          }
        },

        // 🔥 MANUAL CHECK (LIKE checkNow)
        checkNow: async (profile) => {
          try {
            validateProfile(profile);

            set({ loading: true });

            const ref = doc(db, "schools", profile.schoolId);
            const snap = await getDoc(ref);

            if (!snap.exists()) throw new Error("School not found");

            const result = computeAccess(snap.data());

            set({
              ...result,
              loading: false,
              error: null,
            });

            await cache.set(result);
          } catch (error) {
            set({
              loading: false,
              error: error.message,
            });
          }
        },

        // 🔥 STOP LISTENER
        stopListening: () => {
          const unsub = get().unsubscribe;

          if (typeof unsub === "function") unsub();

          set({ unsubscribe: null });
        },
      };
    },
    {
      name: "access-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useAccessStore;
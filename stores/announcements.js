import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { collection, doc, onSnapshot } from "firebase/firestore";
import { db } from "@/services/firebase";

const ANNOUNCEMENTS_CACHE = "announcements-cache";

const useAnnouncements = create(
  persist(
    (set, get) => {
      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(ANNOUNCEMENTS_CACHE);
            return data ? JSON.parse(data) : [];
          } catch {
            return [];
          }
        },
        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              ANNOUNCEMENTS_CACHE,
              JSON.stringify(data)
            );
          } catch {}
        },
      };

      return {
        announcements: [],
        loading: false,
        isRead: false,
        error: null,
        unsubscribe: null,

        // 🔥 HYDRATE CACHE
        useCachedAnnouncements: async () => {
          set({ loading: true });

          const cached = await cache.get();

          set({
            announcements: cached,
            loading: false,
          });

          return cached;
        },

        readData: () => set({isRead: true}),
        // 🔥 REALTIME LISTENER
        listenToAnnouncements: async (profile, status) => {
          try {
            if (!profile?.schoolId) return;

            // stop old listener
            const prev = get().unsubscribe;
            if (typeof prev === "function") prev();

            set({ loading: true, unsubscribe: null });

            // load cache instantly
            const cached = await cache.get();
            if (cached.length) {
              set({ announcements: cached, loading: false });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const ref = doc(db,"appInfo", "notifications");

            const unsubscribe = onSnapshot(
              ref,
              async (snap) => {
                const data = snap.data()?.data || [];
                
                set({
                  announcements: data,
                  loading: false,
                  isRead: data.length > 0 ? false : true,
                  error: null,
                });

                await cache.set(data);
              },
              async () => {
                const cached = await cache.get();

                

                set({
                  announcements: cached,
                  loading: false,
                  error: "Offline - using cache",
                });
              }
            );
            set({ unsubscribe });
          } catch (error) {
            const cached = await cache.get();

            set({
              announcements: cached,
              loading: false,
              error: error.message,
            });
          }
        },

        // 🛑 STOP LISTENER
        stopListening: () => {
          const unsub = get().unsubscribe;

          if (typeof unsub === "function") unsub();

          set({ unsubscribe: null });
        },
      };
    },
    {
      name: "announcements-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useAnnouncements;
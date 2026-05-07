import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TEACHERS_CACHE_KEY = "teachers-cache";

const useTeachers = create(
  persist(
    (set, get) => {
      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(TEACHERS_CACHE_KEY);
            return data ? JSON.parse(data) : [];
          } catch {
            return [];
          }
        },
        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              TEACHERS_CACHE_KEY,
              JSON.stringify(data)
            );
          } catch {}
        },
      };

      const syncCache = async () => {
        const { teachers } = get();
        await cache.set(teachers);
      };

      return {
        teachers: [],
        loading: false,
        error: null,
        unsubscribe: null,

        /* ================= HYDRATE CACHE ================= */
        loadCached: async () => {
          const cached = await cache.get();
          set({ teachers: cached });
          return cached;
        },

        /* ================= LISTEN REALTIME ================= */
        listenToTeachers: async (profile, status) => {
          try {
            if (!profile?.schoolId) return;

            // stop old listener
            const prev = get().unsubscribe;
            if (typeof prev === "function") prev();

            set({ unsubscribe: null, loading: true });

            // hydrate cache first
            const cached = await cache.get();
            if (cached.length) {
              set({ teachers: cached, loading: false });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const schoolRef = doc(db, "schools", profile.schoolId);

            const unsubscribe = onSnapshot(
              schoolRef,
              async (snap) => {
                if (!snap.exists()) return;

                const data = snap.data();
                const teachers = data.teachers || [];


                set({
                  teachers,
                  loading: false,
                  error: null,
                });

                await cache.set(teachers);
              },
              async (error) => {
                const cached = await cache.get();

                set({
                  teachers: cached,
                  loading: false,
                  error: "Realtime failed, using cache",
                });
              }
            );

            set({ unsubscribe });
          } catch (err) {
            const cached = await cache.get();
            set({
              teachers: cached,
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

        /* ================= UPDATE ================= */
        updateTeacherClass: async (schoolId, teacherId, newClassId) => {
          try {
            if (!schoolId || !teacherId || !newClassId) return;

            const teacherRef = doc(db, "users", teacherId);
            await updateDoc(teacherRef, {
              classId: newClassId,
            });

            const schoolRef = doc(db, "schools", schoolId);
            const snap = await getDoc(schoolRef);

            if (!snap.exists()) return;
            const existingTeachers = snap.data().teachers || [];

            const updatedTeachers = existingTeachers.map((t) =>
              t.uid === teacherId ? { ...t, classId: newClassId } : t
            );

            await updateDoc(schoolRef, {
              teachers: updatedTeachers,
            });
          } catch (err) {
            
            set({ error: err.message });
          }
        },

        /* ================= DELETE ================= */
        deleteTeacher: async (schoolId, teacherId) => {
          try {
            if (!schoolId || !teacherId) return;

            await deleteDoc(doc(db, "users", teacherId));

            const schoolRef = doc(db, "schools", schoolId);
            const snap = await getDoc(schoolRef);

            if (!snap.exists()) return;

            const existingTeachers = snap.data().teachers || [];

            const updatedTeachers = existingTeachers.filter(
              (t) => t.uid !== teacherId
            );

            await updateDoc(schoolRef, {
              teachers: updatedTeachers,
            });
          } catch (err) {
            set({ error: err.message });
          }
        },
      };
    },
    {
      name: "teachers-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTeachers;
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PUPILS_CACHE_KEY = "pupils-cache";

const usePupils = create(
  persist(
    (set, get) => {
      const validateProfile = (profile) => {
        if (!profile?.schoolId || !profile?.classId) {
          throw new Error("Missing profile data (schoolId/classId)");
        }
      };

      const cache = {
        get: async () => {
          try {
            const data = await AsyncStorage.getItem(PUPILS_CACHE_KEY);
            return data ? JSON.parse(data) : [];
          } catch {
            return [];
          }
        },
        set: async (data) => {
          try {
            await AsyncStorage.setItem(
              PUPILS_CACHE_KEY,
              JSON.stringify(data)
            );
          } catch { }
        },
      };

      // 🔥 always keep cache in sync
      const syncCache = async () => {
        const { pupils } = get();
        await cache.set(pupils);
      };

      return {
        pupils: [],
        loading: false,
        error: null,
        unsubscribe: null,

        // 🔥 HYDRATE FROM CACHE ONLY
        useCachedPupils: async () => {
          set({ loading: true });

          const cached = await cache.get();

          set({
            pupils: cached,
            loading: false,
            error: null,
          });

          return cached;
        },

        listenToPupils: async (profile, status) => {

          try {
            validateProfile(profile);

            // stop old listener
            const prev = get().unsubscribe;
            if (typeof prev === "function") return;

            const currentPupils = get().pupils;

            set({
              error: null,
              unsubscribe: null,
              loading: currentPupils.length === 0
            });
            // hydrate instantly
            const cached = await cache.get();
            if (cached.length) {
              set({ pupils: cached, loading: false });
            }

            if (!status) {
              set({ loading: false });
              return;
            }

            const pupilsRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId,
            );

            const unsubscribe = onSnapshot(
              pupilsRef,
              async (snapshot) => {
                if (!snapshot.exists()) return;
                const data = snapshot.data();
                const pupils = data.pupils || [];

                set({
                  pupils,
                  loading: false,
                  error: null,
                });

                await cache.set(pupils);
              },
              async (error) => {


                const cached = await cache.get();

                set({
                  pupils: cached || [],
                  loading: false,
                  error: "Realtime failed, using cache",
                });
              }
            );

            set({ unsubscribe });
          } catch (error) {
            const cached = await cache.get();
            set({
              pupils: cached,
              loading: false,
              error: error.message,
            });
          }
          finally {
            set({ loading: false })
          }
        },

        // 🔥 STOP
        stopListening: () => {
          const unsub = get().unsubscribe;
          if (typeof unsub === "function") unsub();
          set({ unsubscribe: null });
        },

        // 🔥 ADD (optimistic + cache sync)
        addPupil: async (profile, pupilData) => {
          const prevPupils = get().pupils;
          try {
            validateProfile(profile);
            set({ loading: true });

            const pupilsCol = collection(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId,
              "pupils"
            );

            const pupilDoc = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId
            );

            const classRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId
            );


            const docRef = doc(pupilsCol);

            const newPupil = {
              id: docRef.id,
              name: pupilData.pupilName.trim(),
              sex: pupilData.sex.trim(),
              grade: profile.classId,
              parent: {
                name: pupilData.parentName.trim(),
                contact: pupilData.parentContact.trim(),
              },
              createdAt: new Date(),
            };

            set((state) => ({
              pupils: [newPupil, ...state.pupils],
            }));

            const snap = await getDoc(pupilDoc);

            if (snap.exists()) {
              const existingPupils = snap.data().pupils || [];

              const alreadyExists = existingPupils.some(
                (c) => c.id === docRef.id
              );

              const pupilObj = {
                id: docRef.id,
                name: pupilData.pupilName.trim(),
                sex: pupilData.sex.trim(),
                parent: {
                  name: pupilData.parentName.trim(),
                  contact: pupilData.parentContact.trim(),
                },
              };

              if (!alreadyExists) {
                await updateDoc(pupilDoc, {
                  pupils: [...existingPupils, pupilObj]
                });
              }
            }


            await syncCache();

            await setDoc(docRef, newPupil);

            await updateDoc(classRef, {
              totalPupils: increment(1),
            });

            set({ loading: false });

          } catch (error) {
            set({ loading: false, error: error.message, pupils: prevPupils });
          }
        },
        add100Pupils: async (profile, basePupilData) => {
          try {
            validateProfile(profile);
            set({ loading: true });

            const pupilsCol = collection(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId,
              "pupils"
            );

            const classRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId
            );

            const batch = writeBatch(db);

            // get existing once
            const classSnap = await getDoc(classRef);
            const existingPupils = classSnap.exists()
              ? classSnap.data().pupils || []
              : [];

            const newPupilsForClassDoc = [];
            const newPupilsForState = [];

            // 🔥 generate 100 pupils
            for (let i = 1; i <= 100; i++) {
              const docRef = doc(pupilsCol);

              const newPupil = {
                id: docRef.id,
                name: `${basePupilData.pupilName.trim()} ${i}`, // 👈 append index
                sex: basePupilData.sex.trim(),
                grade: profile.classId,
                parent: {
                  name: basePupilData.parentName.trim(),
                  contact: basePupilData.parentContact.trim(),
                },
                createdAt: new Date(),
              };

              const pupilObj = {
                id: docRef.id,
                name: newPupil.name,
                sex: newPupil.sex,
                parent: newPupil.parent,
              };

              newPupilsForClassDoc.push(pupilObj);
              newPupilsForState.push(newPupil);

              batch.set(docRef, newPupil);
            }

            // update class doc once
            batch.update(classRef, {
              pupils: [...existingPupils, ...newPupilsForClassDoc],
              totalPupils: increment(100),
            });

            await batch.commit();

            // update local state once
            set((state) => ({
              pupils: [...newPupilsForState, ...state.pupils],
            }));

            await syncCache();

            set({ loading: false });
          } catch (error) {
            set({ loading: false, error: error.message });
          }
        },
        // 🔥 DELETE (optimistic)
        deletePupil: async (profile, pupilId) => {
          const prevPupils = get().pupils;
          try {
            validateProfile(profile);
            set({ loading: true, error: null });

            set((state) => ({
              pupils: state.pupils.filter((p) => p.id !== pupilId),
            }));

            const pupilDocRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId,
              "pupils",
              pupilId
            );

            const classRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId
            );

            // 1. Remove from pupils collection
            await deleteDoc(pupilDocRef);

            // 2. Update class pupils array
            const classSnap = await getDoc(classRef);

            if (classSnap.exists()) {
              const existingPupils = classSnap.data().pupils || [];

              const updatedPupils = existingPupils.filter(
                (p) => p.id !== pupilId
              );

              await updateDoc(classRef, {
                pupils: updatedPupils,
                totalPupils: increment(-1),
              });
            }

            await syncCache();

            set({ loading: false });
          } catch (error) {
            set({ loading: false, error: error.message, pupils: prevPupils });
          }
        },

        // 🔥 UPDATE (optimistic)
        updatePupil: async (profile, pupilId, updatedData) => {
          try {
            validateProfile(profile);
            set({ loading: true, error: null });

            const pupilRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId,
              "pupils",
              pupilId
            );

            const classRef = doc(
              db,
              "schools",
              profile.schoolId,
              "classes",
              profile.classId
            );

            const updatePayload = {
              ...(updatedData.pupilName && {
                name: updatedData.pupilName.trim(),
              }),
              ...(updatedData.sex && {
                sex: updatedData.sex.trim(),
              }),
              ...(updatedData.parentName && {
                "parent.name": updatedData.parentName.trim(),
              }),
              ...(updatedData.parentContact && {
                "parent.contact": updatedData.parentContact.trim(),
              }),
              updatedAt: new Date(),
            };

            // 1. Optimistic update (local state)
            set((state) => ({
              pupils: state.pupils.map((p) =>
                p.id === pupilId
                  ? {
                    ...p,
                    name: updatedData.pupilName?.trim() ?? p.name,
                    sex: updatedData.sex?.trim() ?? p.sex,
                    parent: {
                      ...p.parent,
                      name: updatedData.parentName?.trim() ?? p.parent?.name,
                      contact:
                        updatedData.parentContact?.trim() ?? p.parent?.contact,
                    },
                    updatedAt: new Date(),
                  }
                  : p
              ),
            }));

            await syncCache();

            // 2. Update sub-collection document
            await updateDoc(pupilRef, updatePayload);

            // 3. Sync class pupils array
            const classSnap = await getDoc(classRef);

            if (classSnap.exists()) {
              const existingPupils = classSnap.data().pupils || [];

              const updatedPupils = existingPupils.map((p) =>
                p.id === pupilId
                  ? {
                    ...p,
                    name: updatedData.pupilName?.trim() ?? p.name,
                    sex: updatedData.sex?.trim() ?? p.sex,
                    parent: {
                      ...p.parent,
                      name: updatedData.parentName?.trim() ?? p.parent?.name,
                      contact:
                        updatedData.parentContact?.trim() ?? p.parent?.contact,
                    },
                  }
                  : p
              );

              await updateDoc(classRef, {
                pupils: updatedPupils,
              });
            }

            set({ loading: false });
          } catch (error) {
            set({ loading: false, error: error.message });
          }
        },
      };
    },
    {
      name: "pupils-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default usePupils;
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

import usePupils from "./pupils";
import useAttendanceStore from "./attendance";
import { getToday } from "@/utils/getToday";
import { getMonthName } from "@/utils/getMonth";

import { doc, setDoc } from "firebase/firestore";
import { db } from "@/services/firebase";

import useToast from "@/stores/toast";
import { checkIsSyncToday, checkPartialSyncToday, setIsSyncToday, setPartialSyncToday } from "@/utils/syncToday";

const buildMap = (data = []) => {
  const map = {};
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    map[r.id] = r;
  }
  return map;
};

const useMarking = create(
  persist(
    (set, get) => ({
      todayRecords: {
        date: getToday(),
        data: [],
      },
      isAllSync: false,
      isPartialSync: false,
      localMap: {},
      loading: false,
      error: null,
      setAllSync: (v) => set({ isAllSync: v }),
      setPartialSync: (v) => set({ isPartialSync: v }),

      isClosed: () => {
        const { todayRecords } = get();

        const data = todayRecords?.data || [];

        // true if at least one record is already synced
        return data.some((r) => r.isSync === true);
      },

      ensureToday: () => {
        const current = get().todayRecords;
        const today = getToday();

        if (current?.date !== today) {
          set({
            todayRecords: {
              date: today,
              data: [],
            },
            localMap: {},
            isAllSync: false, // 🔥 reset on new day
          });
        }
      },

      mark: (id, status) => {
        get().ensureToday();

        set((state) => {
          const updatedMap = {
            ...state.localMap,
            [id]: {
              id,
              status,
              isSync: false,
            },
          };

          return {
            localMap: updatedMap,
            todayRecords: {
              date: state.todayRecords.date,
              data: Object.values(updatedMap),
            },
          };
        });
      },
      markAllPresent: () => {
        get().ensureToday();

        const pupils = usePupils.getState().pupils || [];

        set((state) => {
          const updatedMap = { ...state.localMap };

          for (let i = 0; i < pupils.length; i++) {
            const id = pupils[i].id;

            updatedMap[id] = {
              id,
              status: "present",
              isSync: false,
            };
          }

          return {
            localMap: updatedMap,
            todayRecords: {
              date: state.todayRecords.date,
              data: Object.values(updatedMap),
            },
          };
        });
      },

      markAllHoliday: async (user) => {

        get().ensureToday();
        const toast = useToast.getState().show;
        const pupils = usePupils.getState().pupils || [];

        const partial = await checkPartialSyncToday(user);

        if (partial) {
          toast("Cannot mark all as holiday: partial sync already exists for today", "error");
          return;
        }

        set((state) => {
          const updatedMap = { ...state.localMap };

          for (let i = 0; i < pupils.length; i++) {
            const id = pupils[i].id;

            updatedMap[id] = {
              id,
              status: "holiday",
              isSync: false,
            };
          }

          return {
            localMap: updatedMap,
            todayRecords: {
              date: state.todayRecords.date,
              data: Object.values(updatedMap),
            },
          };
        });
      },
      submit: async (profile, status) => {
        try {
          set({ loading: true, error: null });

          const toast = useToast.getState().show;

          if (!status) {
            set({ loading: false });
            toast("You are offline", "error");
            return;
          }

          const { todayRecords } = get();
          const pupils = usePupils.getState().pupils || [];

          const termRaw = await AsyncStorage.getItem("term-cache");
          const term = termRaw ? JSON.parse(termRaw) : null;

          const today = getToday();
          const monthName = getMonthName(today);
          const year = new Date().getFullYear();

          const validIds = new Set(pupils.map((p) => String(p.id)));

          // ✅ filter valid
          const filtered = (todayRecords.data || []).filter((r) =>
            validIds.has(String(r.id))
          );

          if (filtered.length === 0) {
            set({ loading: false });
            toast("No valid attendance data to submit", "error");
            return;
          }
          const finalData = filtered.map((r) => ({
            ...r,
            isSync: true,
          }));

          const monthRef = doc(
            db,
            "schools",
            profile.schoolId,
            "classes",
            profile.classId,
            "attendance",
            String(year),
            term.activeTerm,
            monthName
          );

          // 🔥 ALWAYS get fresh state (important)
          let monthData =
            useAttendanceStore.getState().monthData || {};

          let records = Array.isArray(monthData.records)
            ? monthData.records
            : [];

          const existingToday =
            records.find((r) => r.date === today)?.data || [];

          const isAllSyncToday = await checkIsSyncToday(profile) ||
            get().isAllSync ||
            records.find((r) => r.date === today)?.isAllSync;

          if (isAllSyncToday) {
            set({ loading: false });
            toast("Data already fully synced", "warning");
            return;
          }

          // ✅ merge existing + new
          const map = new Map();

          existingToday.forEach((r) => {
            map.set(String(r.id), r);
          });

          finalData.forEach((r) => {
            map.set(String(r.id), r);
          });

          const cleanData = Array.from(map.values()).filter((r) =>
            validIds.has(String(r.id))
          );

          // ✅ chunk into batches of 40
          const chunkArray = (array, size = 40) => {
            const chunks = [];
            for (let i = 0; i < array.length; i += size) {
              chunks.push(array.slice(i, i + size));
            }
            return chunks;
          };

          const batches = chunkArray(cleanData, 40);

          // 🔥 progressive accumulation
          let accumulatedMap = new Map();

          existingToday.forEach((r) => {
            accumulatedMap.set(String(r.id), r);
          });


          const pupilIds = new Set(pupils.map((p) => String(p.id)));
          const attendanceIds = finalData.map((p) => String(p.id));

          const isAllSync = cleanData.length === pupils.length && attendanceIds.every((id) => pupilIds.has(id));
          const partialSync = cleanData.length > 0 && cleanData.some(r => r.isSync) && attendanceIds.every((id) => pupilIds.has(id));
          for (let i = 0; i < batches.length; i++) {
            const batch = batches[i];

            batch.forEach((r) => {
              accumulatedMap.set(String(r.id), r);
            });

            const partialData = Array.from(accumulatedMap.values());

            const todayRecord = {
              date: today,
              data: partialData, // ✅ grows each batch
              markedBy: profile?.name || "Teacher",
              markedById: profile?.uid || null,
              markedAt: Date.now(),
              isPartialSync: partialSync,
              isAllSync: false, // 🔥 only true at final
            };

            // ✅ update ONLY today's record
            const updatedRecords = [
              ...records.filter((r) => r.date !== today),
              todayRecord,
            ];

            await setDoc(
              monthRef,
              {
                ...monthData,
                records: updatedRecords,
              },
              { merge: true }
            );

            // 🔥 keep local records in sync (important)
            records = updatedRecords;

            await new Promise((res) => setTimeout(res, 200));
          }
          // ✅ FINAL WRITE (mark complete)
          const finalTodayRecord = {
            date: today,
            data: cleanData,
            markedBy: profile?.name || "Teacher",
            markedById: profile?.email || null,
            markedAt: Date.now(),
            isAllSync,
            isPartialSync: partialSync
          };

          const finalRecords = [
            ...records.filter((r) => r.date !== today),
            finalTodayRecord,
          ];

          await setDoc(
            monthRef,
            {
              ...monthData,
              records: finalRecords,
            },
            { merge: true }
          );

          setIsSyncToday(isAllSync, profile);
          setPartialSyncToday(partialSync, profile);
          set({ isAllSync: isAllSync, isPartialSync: partialSync });

          set({
            todayRecords: { date: today, data: [] },
            localMap: {},
            loading: false,
          });

          toast(`${batches.length} ${batches.length === 1 ? "batch" : "batches"} submitted`, "success");
        } catch (error) {
          const toast = useToast.getState().show;

          toast("Submit failed", "error");

          set({
            loading: false,
            error: error.message || "Submit failed",
          });
        }
      },

      clear: () => {
        set({
          todayRecords: {
            date: getToday(),
            data: [],
          },
          localMap: {},
          error: null,
        });
      },
    }),
    {
      name: "marking-storage",
      storage: createJSONStorage(() => AsyncStorage),

      merge: (persistedState, currentState) => {
        const merged = {
          ...currentState,
          ...persistedState,
        };

        const data = merged?.todayRecords?.data || [];
        merged.localMap = buildMap(data);

        merged.todayRecords.date = getToday();

        return merged;
      },
    }
  )
);

export default useMarking;
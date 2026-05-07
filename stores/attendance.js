import { create } from "zustand";
import { onSnapshot, doc, setDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { db } from "@/services/firebase";
import { getToday } from "@/utils/getToday";
import { getMonthName } from "@/utils/getMonth";
import useToast from "./toast";
import useMarking from "./marking";
import { setIsSyncToday, setPartialSyncToday } from "@/utils/syncToday";
import { speak } from "./speak";

const CACHE_KEY = (user = {}) =>
  `Cache_Key_Att_user_${user?.schoolId}_${user?.classId}`;

const TODAY = getToday();

/* ================= HELPERS ================= */
const buildMap = (data = []) => {
  const map = {};
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    map[r.id] = r;
  }
  return map;
};

const isSameToday = (a, b) => {
  if (!a || !b) return false;
  if (a.date !== b.date) return false;

  const ad = a.data || [];
  const bd = b.data || [];

  if (ad.length !== bd.length) return false;

  for (let i = 0; i < ad.length; i++) {
    const x = ad[i];
    const y = bd[i];
    if (x.id !== y.id || x.status !== y.status) return false;
  }

  return true;
};

/* ================= STORE ================= */
const useAttendanceStore = create((set, get) => {
  const cache = {
    get: async (user = {}) => {
      try {
        const raw = await AsyncStorage.getItem(CACHE_KEY(user));

        return raw
          ? JSON.parse(raw)
          : {
            monthData: null,
            todayData: { date: TODAY, data: [] },
          };
      } catch {
        return {
          monthData: null,
          todayData: { date: TODAY, data: [] },
        };
      }
    },

    set: async (user = {}, monthData, todayData) => {
      try {
        const key = CACHE_KEY(user);
        await AsyncStorage.setItem(
          key,
          JSON.stringify({ monthData, todayData })
        );
      } catch { }
    },
  };

  return {
    monthData: null,
    todayData: { date: TODAY, data: [] },
    todayMap: {},
    loading: false,
    error: null,
    unsubscribe: null,
    partialToday: false,

    /* ================= CACHE LOAD ================= */
    useCachedAttendance: async (profile = {}) => {
      set({ loading: true, error: null });

      try {
        const cached = await cache.get(profile);

        set({
          monthData: cached.monthData,
          todayData: cached.todayData,
          todayMap: buildMap(cached.todayData?.data),
          loading: false,
        });

        return cached;
      } catch {
        set({ loading: false, error: "Failed to load cache" });
      }
    },

    /* ================= LISTENER ================= */
    listenToMonth: async (profile, term, status, isSync, isWeekend) => {

      const toast = useToast.getState().show;
      const setSync = useMarking.getState().setAllSync;
      const setPartialSync = useMarking.getState().setPartialSync;

      try {
        const prevUnsub = get().unsubscribe;
        if (typeof prevUnsub === "function") prevUnsub();

        set({ unsubscribe: null, loading: true, error: null });

        const cached = await cache.get(profile);

        // preload cache immediately
        if (cached.monthData || !term) {
          set({
            monthData: cached.monthData,
            todayData: cached.todayData,
            todayMap: buildMap(cached.todayData?.data),
            loading: false,
          });
        }

        if (!status || isSync || isWeekend) {
          toast("Using cached data");
          set({ loading: false });
          return;
        }

        if (!term?.activeTerm) {
          set({
            monthData: cached.monthData,
            todayData: cached.todayData,
            todayMap: buildMap(cached.todayData?.data),
            loading: false,
            error: "No active term",
          });
          return;
        }

        const monthName = getMonthName(TODAY);
        const year = new Date().getFullYear();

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

        const unsubscribe = onSnapshot(
          monthRef,
          async (snapshot) => {
            try {
              if (!snapshot.exists()) {
                const newMonth = {
                  month: monthName,
                  year: String(year),
                  termId: term.activeTerm,
                  records: [],
                  createdAt: new Date(),
                };

                await setDoc(monthRef, newMonth, { merge: true });

                const emptyToday = {
                  date: TODAY,
                  data: [],
                  isAllSync: false,
                };

                set({
                  monthData: newMonth,
                  todayData: emptyToday,
                  todayMap: {},
                  loading: false,
                });

                await cache.set(profile, newMonth, emptyToday);
                return;
              }

              const monthData = snapshot.data();
              const records = monthData?.records ?? [];
              const todayRecord =
                records.find((r) => r.date === TODAY) ?? {
                  date: TODAY,
                  data: [],
                  isAllSync: false,
                  isPartialSync: false,
                };

              const prev = get().todayData;
              if (isSameToday(prev, todayRecord)) {
                toast("Everything is already up to date.", "success");
                setIsSyncToday(todayRecord?.isAllSync, profile);
                setPartialSyncToday(todayRecord?.isPartialSync, profile)
                setPartialSync(todayRecord?.isPartialSync);
                setSync(todayRecord?.isAllSync);
                set({ loading: false });
                return;
              }

              const map = buildMap(todayRecord.data);
              set({
                monthData,
                todayData: todayRecord,
                todayMap: map,
                loading: false,
                error: null,
                partialToday: todayRecord?.isPartialSync
              });

              setIsSyncToday(todayRecord?.isAllSync, profile);
              setPartialSyncToday(todayRecord?.isPartialSync, profile)
              setPartialSync(todayRecord?.isPartialSync);
              setSync(todayRecord?.isAllSync);
              await cache.set(profile, monthData, todayRecord);
              toast("Fetched data.", "success");

              if (
                todayRecord?.data?.length > 0 &&
                todayRecord?.markedBy && 
                profile?.uid !== todayRecord?.markedById
              ) {
                speak(`Attendance was marked by ${todayRecord.markedBy}`);
              }
            } catch (e) { }
          },
          async () => {
            const cached = await cache.get(profile);

            set({
              monthData: cached.monthData,
              todayData: cached.todayData,
              todayMap: buildMap(cached.todayData?.data),
              loading: false,
              error: "Realtime failed, using cache",
            });
          }
        );

        set({ unsubscribe });
      } catch (error) {
        const cached = await cache.get(profile);
        set({
          monthData: cached.monthData,
          todayData: cached.todayData,
          todayMap: buildMap(cached.todayData?.data),
          loading: false,
          error: error?.message || "Something went wrong",
        });
      }
    },

    /* ================= STOP ================= */
    stopListening: () => {
      const unsub = get().unsubscribe;
      if (typeof unsub === "function") unsub();

      set({
        unsubscribe: null,
        monthData: null,
        todayData: { date: TODAY, data: [] },
        todayMap: {},
      });
    },
  };
});

export default useAttendanceStore;
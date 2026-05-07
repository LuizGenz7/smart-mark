import CustomTabBar from "@/components/CustomBottomNavbar";
import useAttendanceStore from "@/stores/attendance";
import useAuth from "@/stores/auth";
import useMarking from "@/stores/marking";
import useNetwork from "@/stores/network";
import useTerm from "@/stores/term";
import { isWeekend } from "@/utils/isweekend";
import { Tabs } from "expo-router";
import { useEffect, useRef } from "react";

import { checkIsSyncToday, clearIsSyncToday, clearPartialSyncToday } from "@/utils/syncToday";

export default function TabsLayout() {
  const user = useAuth((s) => s.user);
  const term = useTerm((s) => s.activeTerm);
  const isConnected = useNetwork((s) => s.isConnected);
  const listenToMonth = useAttendanceStore((s) => s.listenToMonth);
  const stopMonth = useAttendanceStore((s) => s.stopListening);
  const setAllSync = useMarking((s) => s.setAllSync);
  const isAllSync = useMarking((s) => s.isAllSync);
  const started = useRef(false);
  const prevConnection = useRef(null);
  const isWeekendToday = isWeekend();

  /* ================= SYNC CHECK ================= */
  useEffect(() => {
    if (!user?.schoolId || !user?.classId) return;

    const run = async () => {
      const sync = (await checkIsSyncToday(user)) ?? false;
      setAllSync(sync);
    };

    run();
  }, [user?.classId]);

  useEffect(() => {
    const check = async () => {
      const sync = (await checkIsSyncToday(user)) ?? false;
    };

    check();
  }, []);

  /* ================= RESET ================= */
  useEffect(() => {
    setAllSync(false);
  }, [user.classId]);

  /* ================= MAIN LISTENER ================= */
  useEffect(() => {
    if (!user?.schoolId || !user?.classId || !term) return;

    if (started.current && prevConnection.current === isConnected) return;
    prevConnection.current = isConnected;
    started.current = true;

    // 🔥 GET SYNC VALUE BEFORE STARTING LISTENER
    const init = async () => {
      await clearIsSyncToday(user)
      const sync = (await checkIsSyncToday(user)) ?? false;
      listenToMonth(user, term, isConnected, sync, isWeekendToday);
    };

    init();

    return () => {
      stopMonth?.();
    };
  }, [user?.schoolId, user?.classId, term, isConnected, isAllSync]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#020617" },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    />
  );
}

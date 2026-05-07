import CustomTabBar from "@/components/CustomBottomNavbar";
import useAuth from "@/stores/auth";
import useNetwork from "@/stores/network";
import useTeachers from "@/stores/teachers";
import useClasses from "@/stores/classes";
import useTerm from "@/stores/term";
import { Tabs } from "expo-router";
import { useEffect } from "react";

export default function TabsLayout() {
  const user = useAuth((s) => s.user);
  const isConnected = useNetwork((s) => s.isConnected);

  /* ================= TEACHERS ================= */
  const listenToTeachers = useTeachers((s) => s.listenToTeachers);
  const stopTeachers = useTeachers((s) => s.stopListening);

  /* ================= CLASSES ================= */
  const listenToClasses = useClasses((s) => s.listenToClasses);
  const stopClasses = useClasses((s) => s.stopListening);

  const term = useTerm((s) => s.activeTerm);

  /* ================= GLOBAL LISTENERS ================= */
  useEffect(() => {
    if (!user) return;

    // run both listeners in parallel
    listenToTeachers(user, isConnected);
    listenToClasses(user?.schoolId, isConnected);

    return () => {
      stopTeachers?.();
      stopClasses?.();
    };
  }, [user, isConnected]);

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
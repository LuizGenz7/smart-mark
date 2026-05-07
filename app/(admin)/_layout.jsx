import AppBar from "@/components/AppBar";
import CustomBottomSheet from "@/components/BottomSheet";
import CustomDrawer from "@/components/Drawer";
import { useBottomSheet } from "@/stores/bottomSheet";
import useTheme from "@/stores/theme";
import useTerm from "@/stores/term";
import { Drawer } from "expo-router/drawer";
import { useEffect, useRef } from "react";

export default function Layout() {
  const bottomSheetRef = useRef(null);
  const setSheetRef = useBottomSheet((s) => s.setSheetRef);

  const isDark = useTheme((s) => s.isDark);

  const listenToTerm = useTerm((s) => s.listenToTerm);
  const stopTerm = useTerm((s) => s.stopListening);

  /* ================= SHEET INIT ================= */
  useEffect(() => {
    if (bottomSheetRef.current) {
      setSheetRef(bottomSheetRef.current);
    }
  }, []);

  /* ================= TERM LISTENER ================= */
  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      try {
        await listenToTerm();
        if (isMounted) {
          // ready state if needed
        }
      } catch (err) {}
    };

    init();

    return () => {
      isMounted = false;
      stopTerm?.();
    };
  }, []);

  return (
    <>
      <Drawer
        drawerContent={() => <CustomDrawer />}
        screenOptions={{
          drawerStyle: {
            width: "80%",
            borderTopRightRadius: 10,
            borderBottomRightRadius: 10,
            backgroundColor: isDark ? "#020617" : "#f0f0f0",
          },
          header: () => <AppBar />,
        }}
      />

      <CustomBottomSheet ref={bottomSheetRef} />
    </>
  );
}
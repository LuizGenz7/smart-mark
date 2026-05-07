import AppBar from "@/components/AppBar";
import CustomDrawer from "@/components/Drawer";
import useAnnouncements from "@/stores/announcements";

import CustomBottomSheet from "@/components/BottomSheet";
import { useBottomSheet } from "@/stores/bottomSheet";
import useAuth from "@/stores/auth";
import useAccessStore from "@/stores/checkAccess";
import useNetwork from "@/stores/network";
import usePupils from "@/stores/pupils";
import useTerm from "@/stores/term";
import useTheme from "@/stores/theme";
import { Drawer } from "expo-router/drawer";
import { useEffect, useRef } from "react";

export default function Layout() {
  const bottomSheetRef = useRef(null);
  const setSheetRef = useBottomSheet((s) => s.setSheetRef);
  const isDark = useTheme((s) => s.isDark);
  const user = useAuth((s) => s.user);
  const isConnected = useNetwork((s) => s.isConnected);
  const { listenToPupils, stopListening } = usePupils();
  const listenToTerm = useTerm((s) => s.listenToTerm);
  const stopTerm = useTerm((s) => s.stopListening);
  const listenToAccess = useAccessStore((s) => s.listenToAccess);
  const stopAccess = useAccessStore((s) => s.stopListening);
  const listenToAnnouncements = useAnnouncements(
    (s) => s.listenToAnnouncements,
  );
  const stopAnnouncements = useAnnouncements((s) => s.stopAnnouncements);

  useEffect(() => {
    if (bottomSheetRef.current) {
      setSheetRef(bottomSheetRef.current);
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    let isMounted = true;

    const initListeners = async () => {
      try {
        await Promise.all([
          listenToTerm(user, isConnected),
          listenToAccess(user, isConnected),
          listenToPupils(user, isConnected),
          listenToAnnouncements(user, isConnected),
        ]);

        if (isMounted) {
        }
      } catch (err) {}
    };

    initListeners();

    return () => {
      isMounted = false;
      stopTerm?.();
      stopListening?.();
      stopAccess?.();
      stopAnnouncements?.();
    };
  }, [user, isConnected]);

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
    >
      <Drawer.Screen
        name="noaccess"
        options={{
          swipeEnabled: false,
          header: () => {},
          drawerItemStyle: { display: "none" }, // hide from menu
        }}
      />
    </Drawer>
    <CustomBottomSheet ref={bottomSheetRef} />
    </>
  );
}



import { Stack, useRouter, useSegments } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { View, StatusBar, Platform, Appearance } from "react-native";
import { ShimmerProvider } from "react-native-fast-shimmer";
import "../global.css";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { useEffect, useState, useRef } from "react";

import * as NavigationBar from "expo-navigation-bar";
import * as SplashScreen from "expo-splash-screen";
import * as Notifications from "expo-notifications";

import AppModal from "@/components/AppModal";
import Toast from "@/components/Toast";
import CustomSplashScreen from "@/components/Splash";

import useAuth from "@/stores/auth";
import useNetwork from "@/stores/network";
import useTheme from "@/stores/theme";
import useNotifications from "@/stores/notifications";

import AsyncStorage from "@react-native-async-storage/async-storage";

/* ================= NOTIFICATION HANDLER ================= */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,

    // Makes Android show it as a popup / heads-up notification
    priority: Notifications.AndroidNotificationPriority.MAX,
  }),
});
/* ================= PREVENT AUTO HIDE ================= */
SplashScreen.preventAutoHideAsync().catch(() => {});

const RootLayout = () => {
  const router = useRouter();
  const segments = useSegments();

  const user = useAuth((s) => s.user);
  const initialized = useAuth((s) => s.initialized);
  const init = useAuth((s) => s.init);
  const watchAuth = useAuth((s) => s.watchAuth);

  const startNetworkListener = useNetwork((s) => s.startNetworkListener);
  const syncSystemTheme = useTheme((s) => s.syncSystemTheme);

  const initNotifications = useNotifications((s) => s.init);

  /* ================= LOCAL SPLASH CONTROL ================= */
  const [showSplash, setShowSplash] = useState(true);
  const appReady =
    initialized && // auth finished loading
    user !== undefined; // auth state resolved (null or user)
  /* ================= GUARDS ================= */
  const hasInitialized = useRef(false);
  const splashHandled = useRef(false);
  const hasRedirected = useRef(false);

  /* ================= INIT APP (RUN ONCE) ================= */
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    startNetworkListener();
    initNotifications();
    init();

    const unsub = watchAuth();
    return unsub;
  }, []);

  /* ================= HIDE NATIVE SPLASH ASAP ================= */
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  /* ================= CONTROL CUSTOM SPLASH (RUN ONCE) ================= */
  useEffect(() => {
    if (!initialized || splashHandled.current) return;
    splashHandled.current = true;

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000); // match your animation

    return () => clearTimeout(timer);
  }, [initialized]);

  /* ================= ANDROID NOTIFICATION ================= */
  useEffect(() => {
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: 4,
        sound: true,
      }).catch(() => {});
    }
  }, []);

  /* ================= SYSTEM THEME ================= */
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      syncSystemTheme(colorScheme);
    });

    return () => subscription.remove();
  }, [syncSystemTheme]);

  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden").catch(() => {});
  }, []);

  /* ================= ONBOARDING (SAFE REDIRECT) ================= */
  useEffect(() => {
    if (hasRedirected.current) return;

    const run = async () => {
      const hasSeen = await AsyncStorage.getItem("hasSeenOnboard");
      const path = segments?.[0] ?? "";

      if (!hasSeen && path !== "onboard") {
        hasRedirected.current = true;
        router.replace("/onboard");
      }
    };

    run();
  }, [segments]);

  /* ================= SHOW CUSTOM SPLASH ================= */
  if (!appReady) {
    return <CustomSplashScreen />;
  }

  /* ================= MAIN APP ================= */
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ShimmerProvider>
        <BottomSheetModalProvider>
          <View className="bg-slate-950" style={{ flex: 1 }}>
            <StatusBar hidden />

            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Protected guard={user && user.role === "teacher"}>
                <Stack.Screen name="(teacher)" />
              </Stack.Protected>

              <Stack.Protected guard={user && user.role === "schoolAdmin"}>
                <Stack.Screen name="(admin)" />
              </Stack.Protected>

              <Stack.Protected guard={!user}>
                <Stack.Screen name="auth" />
              </Stack.Protected>
            </Stack>

            <AppModal />

            <Toast />
          </View>
        </BottomSheetModalProvider>
      </ShimmerProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;

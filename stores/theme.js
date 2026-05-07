import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance } from "react-native";

const useTheme = create(
  persist(
    (set, get) => ({
      isDark: true,
      useSystem: false,

      toggleTheme: () =>
        set((state) => ({
          isDark: !state.isDark,
          useSystem: false,
        })),

      setTheme: (value) =>
        set({
          isDark: value,
          useSystem: false,
        }),

      setSystemTheme: (enabled) =>
        set(() => {
          if (!enabled) {
            return { useSystem: false };
          }

          const scheme = Appearance.getColorScheme();

          return {
            useSystem: true,
            isDark: scheme === "dark",
          };
        }),

      // 🔥 NEW: live system sync
      syncSystemTheme: (scheme) => {
        if (!get().useSystem) return;

        set({
          isDark: scheme === "dark",
        });
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTheme;
// components/CustomTabBar.js
import { View, Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useTheme from "@/stores/theme";

const TAB_CONFIG = {
  index: { label: "Attendance", icon: "grid" },
  pupils: { label: "Pupils", icon: "people" },
  reports: { label: "Reports", icon: "document-text" },
  profile: { label: "Profile", icon: "person" },
  terms: { label: "Terms", icon: "calendar-number" },
  teachers: { label: "Teachers", icon: "people" },
  classes: { label: "Classes", icon: "business" },
};

export default function CustomTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  const isDark = useTheme((s) => s.isDark);

  // ✅ PROFILE ALWAYS LAST
  const orderedRoutes = [
    ...state.routes.filter((r) => r.name !== "profile"),
    ...state.routes.filter((r) => r.name === "profile"),
  ];

  return (
    <View className="absolute" style={{ bottom: 0, left: 0, right: 0 }}>
      <View
        className={`flex-row items-center pb-2 h-[80px] ${isDark ? "bg-slate-950" : "bg-slate-200"}`}
      >
        {orderedRoutes.map((route) => {
          const isFocused = state.index === state.routes.indexOf(route);

          const config = TAB_CONFIG[route.name] || {
            label: route.name,
            icon: "ellipse",
          };

          const iconName = isFocused ? config.icon : `${config.icon}-outline`;

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              className="flex-1 items-center justify-center"
            >
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? "#f97316" : "#94a3b8"}
              />

              <Text
                className={`text-[10px] mt-1 ${
                  isFocused ? "text-orange-500" : "text-slate-500"
                }`}
              >
                {config.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import useTerm from "@/stores/term";
import { useRouter } from "expo-router";
import useTheme from "@/stores/theme";

/* ================= SCREEN ================= */
const NoTerm = () => {
  const isDark = useTheme((s) => s.isDark);
  const activeTerm = useTerm((s) => s.activeTerm);
  const router = useRouter();

  const now = new Date();

  const parseDMY = (dateStr) => {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
  };

  const beginDate = parseDMY(activeTerm?.begin);
  const endDate = parseDMY(activeTerm?.end);

  /* ================= AUTO REDIRECT ================= */
  useEffect(() => {
    if (!activeTerm || !beginDate || !endDate) return;

    const isActive = beginDate <= now && now <= endDate;

    if (isActive) {
      router.replace("/(teacher)/(tabs)");
    }
  }, [activeTerm]);

  /* ================= STATES ================= */

  // ❌ No term
  if (!activeTerm) {
    return (
      <Base
        isDark={isDark}
        icon="calendar-outline"
        title="No Active Academic Term"
        message={
          "Your school has not set an active academic term yet.\nPlease contact your administrator."
        }
        badge="System Notice"
      />
    );
  }
  // ⏳ Future term (not started yet)
  if (beginDate && beginDate > now) {
    return (
      <Base
        isDark={isDark}
        icon="time-outline"
        title="Future Term Scheduled"
        message={
          "This academic term has been created but has not started yet.\nPlease wait for the start date."
        }
        badge={`Starts ${activeTerm.begin}`}
      />
    );
  }

  // ⛔ Ended term
  if (endDate && endDate < now) {
    return (
      <Base
        isDark={isDark}
        icon="flag-outline"
        title="Term Ended"
        message={
          "This academic term has already ended.\nPlease wait for the next term to be activated."
        }
        badge={`Ended ${activeTerm.end}`}
      />
    );
  }

  return null;
};

/* ================= UI BASE ================= */

const Base = ({ isDark, icon, title, message, badge }) => (
  <View
    className={`flex-1 px-6 items-center justify-center pb-20 ${
      isDark ? "bg-slate-950" : "bg-slate-200"
    }`}
  >
    <View className="w-20 h-20 rounded-full items-center justify-center mb-6 bg-slate-800">
      <Ionicons name={icon} size={36} color="#94a3b8" />
    </View>

    <Text
      className={`text-xl font-semibold text-center mb-2 ${
        isDark ? "text-slate-100" : "text-slate-900"
      }`}
    >
      {title}
    </Text>

    <Text
      className={`text-sm text-center leading-6 ${
        isDark ? "text-slate-500" : "text-slate-600"
      }`}
    >
      {message}
    </Text>

    <View
      className={`mt-6 px-4 py-2 rounded-full ${
        isDark ? "bg-slate-900" : "bg-slate-300"
      }`}
    >
      <Text
        className={`text-xs font-medium ${
          isDark ? "text-slate-500" : "text-slate-700"
        }`}
      >
        {badge}
      </Text>
    </View>
  </View>
);

export default NoTerm;
import { View, Text } from "react-native";
import React from "react";
import useTheme from "@/stores/theme";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "@/stores/auth";

const Weekend = () => {
  const isDark = useTheme((s) => s.isDark);
  const user = useAuth((s) => s.user);

  const role = user?.role || "user";

  const getMessage = () => {
    switch (role) {
      case "teacher":
        return "No marking scheduled for today. Enjoy your rest period.";
      case "admin":
        return "System maintenance mode inactive. All services are idle.";
      default:
        return "System is currently in weekend mode. Take a break.";
    }
  };

  return (
    <View
      className={`flex-1 px-6 items-center justify-center ${
        isDark ? "bg-slate-950" : "bg-slate-200"
      }`}
    >
      {/* ICON CONTAINER */}
      <View className="w-24 h-24 rounded-2xl items-center justify-center mb-6 bg-slate-800">
        <Ionicons name="moon-outline" size={38} color="#94a3b8" />
      </View>

      {/* TITLE */}
      <Text
        className={`text-2xl font-bold text-center mb-2 ${
          isDark ? "text-slate-100" : "text-slate-900"
        }`}
      >
        Weekend Mode
      </Text>

      {/* SUBTITLE */}
      <Text
        className={`text-sm text-center mb-6 ${
          isDark ? "text-slate-400" : "text-slate-600"
        }`}
      >
        System is temporarily inactive
      </Text>

      {/* MESSAGE CARD */}
      <View
        className={`w-full p-5 rounded-2xl border ${
          isDark
            ? "bg-slate-900 border-slate-800"
            : "bg-white border-slate-200"
        }`}
      >
        <View className="flex-row items-center gap-2 mb-3">
          <Ionicons name="information-circle-outline" size={20} color="#f59e0b" />
          <Text
            className={`font-semibold ${
              isDark ? "text-slate-200" : "text-slate-800"
            }`}
          >
            Notice
          </Text>
        </View>

        <Text
          className={`text-sm leading-6 ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {getMessage()}
        </Text>

        <View className="mt-4 flex-row items-center gap-2">
          <Ionicons name="people-outline" size={16} color="#64748b" />
          <Text className="text-xs text-slate-500 capitalize">
            {role} access mode
          </Text>
        </View>
      </View>

      {/* FOOTER BADGE */}
      <View
        className={`mt-6 px-4 py-2 rounded-full border ${
          isDark
            ? "bg-slate-900 border-slate-800"
            : "bg-slate-200 border-slate-300"
        }`}
      >
        <Text className="text-xs text-slate-500">
          SmartMark • System Idle State
        </Text>
      </View>
    </View>
  );
};

export default Weekend;
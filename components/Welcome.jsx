import React from "react";
import { View, Text, Modal, Pressable, ScrollView, Image } from "react-native";
import useTheme from "@/stores/theme";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomePopup({ visible, onClose }) {
  const isDark = useTheme((s) => s.isDark);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/70 px-3">

        {/* CARD */}
        <View
          className={`w-full rounded-xl p-4 ${
            isDark ? "bg-slate-900" : "bg-slate-100"
          }`}
        >

          {/* TOP ICON */}
          <View className="items-center mb-3">
            <Image
              source={require("@/assets/images/icon.png")}
              style={{ width: 70, height: 70, borderRadius: 14 }}
              resizeMode="contain"
            />
          </View>

          {/* TITLE */}
          <Text
            className={`text-xl font-bold text-center ${
              isDark ? "text-slate-100" : "text-slate-900"
            }`}
          >
            Welcome to Smart Mark 🎓
          </Text>

          {/* SUBTITLE */}
          <Text
            className={`text-sm text-center mt-2 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Smart School Management System
          </Text>

          {/* CONTENT */}
          <ScrollView className="mt-5">

            {/* FEATURES */}
            <View className="flex-row items-center gap-2">
              <Ionicons name="layers-outline" size={18} color="#f97316" />
              <Text className={`font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                Core Features
              </Text>
            </View>

            <Text className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              • Attendance marking{"\n"}
              • Pupil management{"\n"}
              • Monthly reports{"\n"}
              • Term reports
            </Text>

            {/* SYSTEM INFO */}
            <View className="flex-row items-center gap-2 mt-4">
              <Ionicons name="phone-portrait-outline" size={18} color="#3b82f6" />
              <Text className={`font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                System Info
              </Text>
            </View>

            <Text className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              • Android only (current version){"\n"}
              • Supports Android 7.0+{"\n"}
              • Optimized for low/mid devices{"\n"}
              • Requires internet sync
            </Text>

            {/* ROLES */}
            <View className="flex-row items-center gap-2 mt-4">
              <Ionicons name="people-outline" size={18} color="#22c55e" />
              <Text className={`font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                User Roles
              </Text>
            </View>

            <Text className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              • Teachers: mark attendance{"\n"}
              • Admins: manage system & reports
            </Text>

            {/* SECURITY */}
            <View className="flex-row items-center gap-2 mt-4">
              <Ionicons name="lock-closed-outline" size={18} color="#a855f7" />
              <Text className={`font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                Privacy & Security
              </Text>
            </View>

            <Text className={`text-xs mt-1 mb-10 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Data is secure and only accessible by authorized users.
              Unauthorized copying or redistribution is prohibited.
            </Text>

          </ScrollView>

          {/* BUTTON */}
          <Pressable
            onPress={onClose}
            className="bg-orange-500 py-3 rounded-xl active:opacity-80"
          >
            <Text className="text-white text-center font-semibold">
              Get Started
            </Text>
          </Pressable>

        </View>
      </View>
    </Modal>
  );
}
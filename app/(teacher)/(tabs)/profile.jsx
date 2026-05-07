
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import * as Application from "expo-application";
import IconButton from "@/components/IconButton";
import PrimaryButton from "@/components/PrimaryButton";
import useAuth from "@/stores/auth";
import usePupils from "@/stores/pupils";
import useTheme from "@/stores/theme";
import useNetwork from "@/stores/network";

export default function Profile() {
  const isDark = useTheme((s) => s.isDark);
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const pupils = usePupils((s) => s.pupils);
  const isConnected = useNetwork(s => s.isConnected);

  // 📱 App version from Expo config
  const appVersion = Application.nativeApplicationVersion || "1.0.0";

  // 📅 Current year
  const year = new Date().getFullYear();

  return (
    <View className={`flex-1 ${isDark ? "bg-slate-950" : "bg-slate-200"}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      >
        {/* ================= HEADER ================= */}
        <View className="items-center mb-8">
          <Image
            source={require("../../../assets/images/profile.webp")}
            style={{
              width: 80,
              height: 80,
              borderRadius: 50,
              borderWidth: 1,
              borderColor: isDark ? "#1e293b" : "#cbd5e1",
            }}
          />
          <Text
            className={`mt-4 text-xl font-bold ${
              isDark ? "text-slate-200" : "text-slate-900"
            }`}
          >
            {user?.name || "Unknown User"}
          </Text>

          <Text className="text-sm capitalize text-slate-500">
            {user?.role || "Teacher"}
          </Text>
        </View>

        {/* ================= INFO CARD ================= */}
        <View
          className={`p-5 rounded-xl gap-4 ${
            isDark ? "bg-slate-900 border border-slate-800" : "bg-slate-100 border border-slate-50"
          }`}
        >
          <Text className="text-slate-500 text-xs mb-2">Profile Info</Text>

          {/* NAME */}
          <View className="flex-row items-center gap-3">
            <IconButton iconName="person-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              {user?.name || "Unknown User"}
            </Text>
          </View>

          {/* EMAIL */}
          <View className="flex-row items-center gap-3">
            <IconButton iconName="mail-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              {user?.email || "No email"}
            </Text>
          </View>

          {/* ROLE */}
          <View className="flex-row items-center gap-3">
            <IconButton iconName="shield-checkmark-outline" />
            <Text
              className={`capitalize ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Role: {user?.role || "Teacher"}
            </Text>
          </View>

          {/* SCHOOL */}
          <View className="flex-row items-center gap-3">
            <IconButton iconName="school-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              {user?.schoolName || "No school assigned"}
            </Text>
          </View>

          {/* CLASS */}
          <View className="flex-row items-center gap-3">
            <IconButton iconName="easel-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              {user?.classId || user?.className || "No class assigned"}
            </Text>
          </View>
        </View>

        {/* ================= EXTRA INFO ================= */}
        <View
          className={`p-5 rounded-xl gap-4 mt-4 ${
            isDark ? "bg-slate-900 border border-slate-800" : "bg-slate-100 border border-slate-50"
          }`}
        >
          <Text className="text-slate-500 text-xs mb-2">Extra Info</Text>

          <View className="flex-row items-center gap-3">
            <IconButton iconName="people-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              Total Pupils: {pupils.length}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <IconButton iconName="sync-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              Sync: { isConnected ? 'Online mode active' : 'You are offline'}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <IconButton iconName="school-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              School App Dashboard
            </Text>
          </View>

          {/* ================= APP INFO (CONSTANTS) ================= */}

          <View className="flex-row items-center gap-3">
            <IconButton iconName="information-circle-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              App Version: {appVersion}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <IconButton iconName="calendar-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              Year: {year}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <IconButton iconName="hardware-chip-outline" />
            <Text className={isDark ? "text-slate-100" : "text-slate-900"}>
              Build: Production Stable Release
            </Text>
          </View>
        </View>

        {/* ================= LOGOUT ================= */}
        <View className="mt-6">
          <PrimaryButton text="Logout" onPress={() => logout?.()} />
        </View>
      </ScrollView>
    </View>
  );
}

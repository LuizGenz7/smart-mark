import SectionTitle from "@/components/SectionTitle";
import useTheme from "@/stores/theme";
import React from "react";
import { View, Text, ScrollView } from "react-native";
import Constants from "expo-constants";

const About = () => {
  const isDark = useTheme((s) => s.isDark);

  // 📱 App version from Expo
  const appVersion = Constants.expoConfig?.version || "1.0.0";

  // 📅 Current year
  const year = new Date().getFullYear();

  return (
    <ScrollView
      className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1 p-6`}
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center mt-2"
    >
      {/* Title */}
      <SectionTitle label="About Smart Mark" className="mb-1" />

      <View>
        {/* Developer */}
        <Text className="text-sm text-slate-500 leading-relaxed">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold`}
          >
            Developer:{" "}
          </Text>
          LuizGenz
        </Text>

        <Text className="text-sm text-slate-500 leading-relaxed mt-1">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold`}
          >
            Application:{" "}
          </Text>
          Smart Mark System
        </Text>

        {/* Description */}
        <Text className="text-sm text-slate-500 mt-4 leading-relaxed">
          This application was developed by{" "}
          <Text className="font-semibold text-slate-400">LuizGenz</Text>, a
          student software developer focused on building secure, efficient,
          and reliable school management systems.
        </Text>

        {/* Purpose */}
        <Text className="text-sm text-slate-500 mt-3 leading-relaxed">
          The system helps schools manage pupil attendance in a{" "}
          <Text className="font-semibold text-slate-400">
            simple, accurate, and organized
          </Text>{" "}
          manner while ensuring data protection.
        </Text>

        {/* Terms */}
        <View className="mt-6">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold mb-1`}
          >
            Terms & Conditions
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            This application is intended strictly for educational use. Any
            unauthorized access, copying, modification, or misuse of the system
            or its data is prohibited.
          </Text>
        </View>

        {/* Privacy */}
        <View className="mt-4">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold mb-1`}
          >
            Privacy Policy
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            Only essential school data such as attendance records is stored.
            No data is shared with third parties and all information is used
            solely for school administration.
          </Text>
        </View>

        {/* Permissions */}
        <View className="mt-4">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold mb-1`}
          >
            Permissions & Access
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            Access is restricted to{" "}
            <Text className="font-semibold text-slate-400">Teachers</Text> and{" "}
            <Text className="font-semibold text-slate-400">
              Administrators
            </Text>
            . Teachers manage attendance records, while administrators control
            system settings and data.
          </Text>
        </View>

        {/* Data Protection */}
        <View className="mt-4">
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold mb-1`}
          >
            Data Protection
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            Reasonable security measures are applied to protect attendance
            data against unauthorized access, loss, or alteration.
          </Text>
        </View>

        {/* Footer */}
        <View
          className={`pt-4 border-t mt-4 ${
            isDark ? "border-slate-800" : "border-slate-300"
          }`}
        >
          <Text className="text-xs text-center text-slate-500">
            Version {appVersion} {"\n"}
            © {year} TheGenz. All rights reserved. {"\n"}
            Unauthorized copying or redistribution is strictly prohibited.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default About;
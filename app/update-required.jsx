import { View, Text, Linking } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

import PrimaryButton from "@/components/PrimaryButton";
import useTheme from "@/stores/theme";

const Update = () => {
  const isDark = useTheme((s) => s.isDark);

  const updateUrl = "https://smartproduction.vercel.app/";

  return (
    <View
      className={`flex-1 items-center justify-center px-6 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      {/* Icon */}
      <Ionicons
        name="cloud-download-outline"
        size={80}
        color={isDark ? "#f97316" : "#ea580c"}
      />

      {/* Title */}
      <Text
        className={`text-2xl font-bold mt-6 text-center ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        Update Required
      </Text>

      {/* Message */}
      <Text
        className={`text-center mt-3 mb-8 ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        Your app version is too old to continue.{"\n"}
        Please update to keep using SmartMark.
      </Text>

      {/* Button */}
      <PrimaryButton
        text="Update Now"
        onPress={() => Linking.openURL(updateUrl)}
        className="bg-orange-500 w-full"
      />

      {/* Footer */}
      <Text
        className={`text-xs mt-4 text-center ${
          isDark ? "text-slate-500" : "text-slate-400"
        }`}
      >
        This update is required to continue using the app.
      </Text>
    </View>
  );
};

export default Update;
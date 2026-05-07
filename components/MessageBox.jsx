import { View, Text, Linking } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

import useTheme from "@/stores/theme";
import PrimaryButton from "./PrimaryButton";

const MessageBox = ({
  title = "Update Available",
  message = "A new version is ready. Please update to continue.",
  url = "https://smartproduction.vercel.app",
  force = false,
  onLater,
  small = false,
}) => {
  const isDark = useTheme((s) => s.isDark);

  const handleUpdate = async () => {
    try {
      if (url) {
        await Linking.openURL(url);
      }
    } catch (err) {
    }
  };

  const handleLater = () => {
    if (force) return;
    onLater?.();
  };

  if (small) {
    return (
      <View className={`w-full gap-2 items-center justify-between px-2`}>
        <Text
          className={`font-semibold text-slate-500`}
        >
          Update Available
        </Text>

        <PrimaryButton
          icon={Ionicons}
          iconName="cloud-download-outline"
          text="Update"
          onPress={handleUpdate}
          className="bg-orange-500 px-4 py-2"
        />
      </View>
    );
  }

  return (
    <View
      className={`w-full items-center p-4 justify-center${
        isDark ? "bg-slate-950" : "bg-white"
      }`}
    >
      <View
        className={`w-full p-6 rounded-2xl items-center ${
          isDark ? "bg-slate-900" : "bg-slate-100"
        }`}
      >
        {/* Icon */}
        <View className="mb-4">
          <Ionicons
            name="cloud-download-outline"
            size={48}
            color={isDark ? "#cbd5f5" : "#334155"}
          />
        </View>

        {/* Title */}
        <Text
          className={`text-xl font-bold mb-2 text-center ${
            isDark ? "text-slate-200" : "text-slate-800"
          }`}
        >
          {force ? "Update Required" : title}
        </Text>

        {/* Message */}
        <Text
          className={`text-sm mb-6 text-center ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {message}
        </Text>

        {/* Buttons */}
        <View className="w-full gap-3">
          <PrimaryButton
            text="Update Now"
            onPress={handleUpdate}
            className="w-full bg-orange-500"
          />

          {/* Only show Later if NOT force update */}
          {!force && (
            <PrimaryButton
              text="Later"
              onPress={handleLater}
              bgColor={isDark ? "bg-slate-700" : "bg-slate-300"}
              activeColor={isDark ? "bg-slate-800" : "bg-slate-200"}
              textColor={isDark ? "text-slate-200" : "text-slate-800"}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default MessageBox;

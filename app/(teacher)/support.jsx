import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import IconButton from "@/components/IconButton";
import PrimaryButton from "@/components/PrimaryButton";
import SectionTitle from "@/components/SectionTitle";
import useTheme from "@/stores/theme";
import { Ionicons } from "@expo/vector-icons";
import * as Application from "expo-application";
import * as Linking from "expo-linking";

/* ================= SAFE LINK HELPER ================= */

const openLink = async (url) => {
  try {
    if (!url) return;
    await Linking.openURL(url);
  } catch (e) {
  }
};

/* ================= ACTIONS ================= */

const sendEmail = () =>
  openLink("mailto:genzlewis@gmail.com");

const sendWhatsApp = () =>
  openLink("https://wa.me/260962063468");

const makeCall = () =>
  openLink("tel:+260962063468");

/* ================= SCREEN ================= */

const Support = () => {
  const isDark = useTheme((s) => s.isDark);
  const currentVersion = Application.nativeApplicationVersion || "1.0.0";
  const year = new Date().getFullYear();

  return (
    <ScrollView
      className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1 p-6`}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ alignItems: "center", marginTop: 10 }}
    >
      {/* TITLE */}
      <SectionTitle label="Support the Developer" className="mb-1" />

      {/* INTRO */}
      <Text className="text-sm text-center text-slate-500 leading-relaxed">
        If you enjoy using{" "}
        <Text className="font-semibold">Smart Mark System</Text>, your support
        helps improve and maintain the app.
      </Text>

      {/* SUPPORT INFO */}
      <View className="mt-4 w-full">
        <Text
          className={`font-semibold mb-1 ${
            isDark ? "text-slate-100" : "text-slate-900"
          }`}
        >
          Buy Me a Coffee ☕
        </Text>

        <Text className="text-xs text-slate-500 leading-relaxed">
          This helps support development and future updates.
        </Text>
      </View>

      {/* CONTACT SECTION */}
      <View className="mt-5 w-full">
        <Text
          className={`font-semibold mb-1 ${
            isDark ? "text-slate-100" : "text-slate-900"
          }`}
        >
          Support & Contact
        </Text>

        <Text className="text-xs text-slate-500 leading-relaxed">
          Reach out for feedback, bugs, or suggestions.
        </Text>

        <View className="mt-6 gap-3">
          {/* EMAIL */}
          <Pressable onPress={sendEmail} className="flex-row items-center gap-4">
            <IconButton iconName="mail-outline" />
            <Text className="font-semibold text-slate-500">
              genzlewis@gmail.com
            </Text>
          </Pressable>

          {/* WHATSAPP */}
          <Pressable onPress={sendWhatsApp} className="flex-row items-center gap-4">
            <IconButton iconName="logo-whatsapp" />
            <Text className="font-semibold text-slate-500">
              +260 962 063 468
            </Text>
          </Pressable>

          {/* CALL */}
          <Pressable onPress={makeCall} className="flex-row items-center gap-4">
            <IconButton iconName="call-outline" />
            <Text className="font-semibold text-slate-500">
              +260 962 063 468
            </Text>
          </Pressable>

          {/* BUTTON */}
          <PrimaryButton
            onPress={sendWhatsApp}
            icon={Ionicons}
            iconName="logo-whatsapp"
            iconColor="text-green-500"
            text="Chat on WhatsApp"
          />
        </View>
      </View>

      {/* THANK YOU */}
      <Text className="text-center mt-6 text-slate-500 font-medium">
        Thank you for supporting independent development.
      </Text>

      {/* FOOTER */}
      <View
        className={`pt-4 border-t mt-5 w-full ${
          isDark ? "border-slate-800" : "border-slate-300"
        }`}
      >
        <Text className="text-xs text-center text-slate-500">
          App Version {currentVersion} {"\n"}
          © {year} Smart Mark. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
};

export default Support;
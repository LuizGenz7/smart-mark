// Support.js
import IconButton from "@/components/IconButton";
import PrimaryButton from "@/components/PrimaryButton";
import SectionTitle from "@/components/SectionTitle";
import useTheme from "@/stores/theme";
import { makeCall, sendEmail, sendWhatsApp } from "@/utils/contacts";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const Support = () => {
  const isDark = useTheme((s) => s.isDark);

  return (
    <ScrollView
      className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1 p-6`}
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center mt-2"
    >
      {/* Title */}
      <SectionTitle label=" Support the Developer" className="mb-1" />

      <View className="">
        {/* Intro */}
        <Text className="text-sm text-center text-slate-500 leading-relaxed">
          If you enjoy using{" "}
          <Text className="font-semibold">Smart Mark System</Text>, your support
          and encouragement help improve and maintain this project.
        </Text>

        {/* Buy Me Coffee */}
        <View>
          <Text
            className={`${isDark ? "text-slate-100" : "text-slate-900"} font-semibold mb-1 mt-4`}
          >
            Buy Me a Coffee ☕
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            “Buy me a coffee” is a simple way to show appreciation for the time,
            effort, and dedication put into developing this application.
            Supporters may reach out using the contact details below.
          </Text>
        </View>

        {/* Support */}
        <View className="mt-4">
          <Text
            className={`${isDark ? "text-slate-100" : "text-slate-900"} font-semibold mb-1`}
          >
            Support & Contact
          </Text>
          <Text className="text-xs text-slate-500 leading-relaxed">
            For support, feedback, or appreciation, you can contact the
            developer using the following details:
          </Text>

          <View className="mt-6 gap-1">
            <Pressable onPress={sendEmail} className="flex-row items-center gap-4">
              <IconButton iconName={"mail-outline"} />
              <Text className="font-semibold text-slate-500">
                genzlewis@gmail.com
              </Text>
            </Pressable>
            <Pressable onPress={sendWhatsApp} className="flex-row items-center gap-4">
              <IconButton iconName={"logo-whatsapp"} />
              <Text className="font-semibold text-slate-500">
                +260 962 063 468
              </Text>
            </Pressable>
            <Pressable onPress={makeCall} className="flex-row mb-4 items-center gap-4">
              <IconButton iconName={"phone-portrait-outline"} />
              <Text className="font-semibold text-slate-500">
                +260 962 063 468
              </Text>
            </Pressable>
            <PrimaryButton onPress={sendWhatsApp} icon={Ionicons} iconColor="text-green-500" iconName="logo-whatsapp" text="Chat on WA" />
          </View>
        </View>

        {/* Appreciation */}
        <Text className="text-center mt-6 text-slate-500 font-medium">
          Thank you for supporting independent development.
        </Text>

        {/* Footer */}
        <View
          className={`pt-4 border-t mt-4 ${isDark ? "border-slate-800" : "border-slate-300"}`}
        >
          <Text className="text-xs text-center text-slate-500">
            Developed by LuizGenz{"\n"}© 2025 TheGenz. All rights reserved.
            {"\n"}
            Unauthorized copying or redistribution is strictly prohibited.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Support;

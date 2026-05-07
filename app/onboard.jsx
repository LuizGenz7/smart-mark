import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";

const slides = [
  {
    title: "Welcome to Smart Mark",
    desc: "Track attendance easily and fast",
    anim: require("../assets/lottie/welcome.json"),
  },
  {
    title: "Fast Marking",
    desc: "Mark pupils in seconds without stress",
    anim: require("../assets/lottie/marking.json"),
  },
  {
    title: "Smart Reports",
    desc: "View performance anytime",
    anim: require("../assets/lottie/statistics.json"),
  },
  {
    title: "Manage Pupils",
    desc: "Add, edit and organize classes easily",
    anim: require("../assets/lottie/pupils.json"),
  },
  {
    title: "Ready to Begin?",
    desc: "Let’s start your journey!",
    anim: require("../assets/lottie/startup.json"),
    isLast: true,
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  const goNext = async () => {
    if (index === slides.length - 1) {
      await AsyncStorage.setItem("hasSeenOnboard", "true");
      router.replace("/auth");
      return;
    }
    setIndex((prev) => prev + 1);
  };

  const goBack = () => {
    if (index > 0) setIndex((prev) => prev - 1);
  };

  const skip = async () => {
    await AsyncStorage.setItem("hasSeenOnboard", "true");
    router.replace("/auth");
  };

  const slide = slides[index];

  return (
    <View className="flex-1 bg-slate-950">

      {/* Skip */}
      <Pressable onPress={skip} className="absolute top-12 right-6 z-10">
        <Text className="text-slate-400">Skip</Text>
      </Pressable>

      {/* Content */}
      <View className="flex-1 justify-center items-center px-6">

        {/* Lottie */}
        <LottieView
          source={slide.anim}
          autoPlay
          loop={!slide.isLast}
          style={{ width: 260, height: 260 }}
        />

        {/* Title */}
        <Text className="text-orange-500 text-2xl font-bold text-center mt-6">
          {slide.title}
        </Text>

        {/* Description */}
        <Text className="text-slate-400 text-center mt-3">
          {slide.desc}
        </Text>

        {/* Final Badge */}
        {slide.isLast && (
          <View className="mt-6 px-4 py-2 bg-slate-800 rounded-full">
            <Text className="text-slate-400 font-bold">
              Smart Mark Is Ready
            </Text>
          </View>
        )}

      </View>

      {/* Bottom Controls */}
      <View className="absolute bottom-10 w-full px-6">

        <View className="flex-row justify-between">

          {/* Back */}
          {!slide.isLast &&  <Pressable
            onPress={goBack}
            disabled={index === 0}
            className={`px-5 py-3 rounded-xl ${
              index === 0 ? "bg-slate-700" : "bg-slate-800"
            }`}
          >
            <Text className="text-slate-500">Back</Text>
          </Pressable>}

          {/* Next / Start */}
          <Pressable
            onPress={goNext}
            className={`px-6 flex items-center justify-center ${
              slide.isLast ? "bg-orange-500 flex-1 rounded-full py-4" : "bg-orange-400 py-3 rounded-xl"
            }`}
          >
            <Text className="text-slate-200 font-bold">
              {slide.isLast ? "Start App" : "Next"}
            </Text>
          </Pressable>

        </View>

      </View>

    </View>
  );
}
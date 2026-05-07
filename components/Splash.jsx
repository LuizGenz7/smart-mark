import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import * as NavigationBar from "expo-navigation-bar";

const CustomSplashScreen = () => {
  const [textIndex, setTextIndex] = useState(0);

  const text = "Marking Made Better";

  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden").catch(() => {});
  }, []);

  useEffect(() => {
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        setTextIndex((prev) => {
          if (prev >= text.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 80);
    }, 1200);

    return () => clearTimeout(start);
  }, []);

  return (
    <View className="flex-1 bg-slate-950 justify-between">
      <View className="flex-1 items-center justify-center">
        <View className="items-center flex-row">
          <Image
            source={require("../assets/images/splash.png")}
            className="size-24 rounded-2xl"
            resizeMode="cover"
          />

          <View>
            
            <Text className="text-orange-500 text-sm font-semibold">
              Smart Mark
            </Text>

            <Text className="text-white text-lg font-extrabold">
              {text.slice(0, textIndex)}
              <Text className="text-orange-500 font-light">|</Text>
            </Text>

            {textIndex >= text.length && (
              <Text className="text-slate-400 -mt-[1px] text-[7px]">
                Smart School Management System
              </Text>
            )}
          </View>
        </View>
      </View>

      <View className="pb-20 items-center">
        <View className="flex-row items-center gap-2">
          <View className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <Text className="text-slate-500 text-xs">
            Built & Designed by{" "}
            <Text className="text-orange-400 font-semibold">LuizGenz</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CustomSplashScreen;
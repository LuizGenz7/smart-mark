import { View, Text, Image, Pressable, Linking } from "react-native";
import React from "react";
import IconButton from "./IconButton";
import PrimaryButton from "./PrimaryButton";
import useTheme from "@/stores/theme";

const PupilProfile = ({ item }) => {
  // Example pupil data
  const pupil = {...item, image: item.sex === 'male' ? require("../assets/images/boy.webp") : require("../assets/images/girl.webp"),}

  const isDark = useTheme(s => s.isDark);
  const callParent = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <View className="flex-1 w-full p-4">
      {/* Profile Header */}
      <View className="items-center justify-center mb-6">
        <Image className="w-28 h-28 rounded-full" source={pupil.image} />
        <Text className="text-2xl font-bold mt-2 text-slate-400">
          {pupil.name}
        </Text>
        <Text className="text-lg -mt-1 text-slate-500">{pupil.grade}</Text>
      </View>

      {/* Parent Info */}
      <View className="rounded-lg">
        <Text className="text-lg px-2 font-semibold text-slate-400 mb-2">
          Parent / Guardian Info
        </Text>

        <View className="py-3 flex-row gap-4 items-center rounded-lg px-2 active:bg-slate-800/20">
          <IconButton iconName={"person-outline"}  colors={`${isDark ? "bg-slate-800 active:bg-slate-700/30" : "bg-slate-300 active:bg-slate-400/60"}`} />
          <Text className="text-lg text-slate-400 font-medium">
            {pupil.parent.name}
          </Text>
        </View>

        <Pressable onPress={() => callParent(pupil.parent.contact)} className="py-3  mb-4 flex-row gap-4 items-center rounded-lg px-2 active:bg-slate-900/20">
          <IconButton action={() => callParent(pupil.parent.contact)} iconName={"call-outline"} colors={`${isDark ? "bg-slate-800 active:bg-slate-700/30" : "bg-slate-300 active:bg-slate-400/60"}`} />
          <Text className="text-lg text-slate-400 font-medium">
            {pupil.parent.contact}
          </Text>
        </Pressable>
        <PrimaryButton onPress={() => callParent(pupil.parent.contact)} text="Call Parent" />
      </View>
    </View>
  );
};

export default PupilProfile;
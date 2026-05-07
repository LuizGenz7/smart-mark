import { View, Text } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

const Empty = ({ main = 'No Pupil Data Yet.', sub = 'Press the top right button to add' }) => {
  return (
    <View className="mt-8 py-4 px-2 items-center justify-center">
      <Text className="text-orange-500">
        <Ionicons name="sad-outline" size={60} />
      </Text>
      <Text className="text-xl mt-3 font-bold text-orange-500 text-center capitalize">{main}</Text>
      <Text className="text-slate-500 capitalize text-center text-xs">{sub}</Text>
    </View>
  );
};

export default Empty;

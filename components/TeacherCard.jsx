import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { useBottomSheet } from "@/stores/bottomSheet";
import EditTeacher from "./EditTeacher";

const TeacherCard = ({ item }) => {
  const openSheet = useBottomSheet((s) => s.open);
  const [fn, ln] = item?.name.split(' ') || "Teacher"; 
  return (
    <View className="relative flex-1 bg-slate-900 px-4 mx-2 mb-4 py-4 rounded-xl">
      {/* HEADER */}
      <View className="flex-row items-center gap-2">
        <Image
          source={require("../assets/images/profile.webp")}
          className="size-10 rounded-full"
        />
        <View>
          <Text className="text-orange-500">{ln || fn || "Teacher"}</Text>
          <Text className="text-xs text-slate-500">{fn}</Text>
        </View>
      </View>
      <Text className="text-slate-500 text-sm mt-3">
        Current: <Text className="text-orange-500">{item.classId}</Text>
      </Text>
      {/* BUTTON ROW */}

      <Pressable
        onPress={() => openSheet(<EditTeacher item={item} />)}
        className="mt-4 bg-orange-500 py-3 rounded-lg active:bg-orange-400"
      >
        <Text className="text-white text-center font-semibold text-xs">
          Edit Teacher
        </Text>
      </Pressable>
    </View>
  );
};

export default TeacherCard;

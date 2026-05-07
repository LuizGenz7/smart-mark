import { View, Text } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import IconButton from "./IconButton";
import useTheme from "@/stores/theme";

const TermCard = ({
  item,
  st = "text-lg",
  nd = "text-xs",
  rd = "text-[8px]",
}) => {
  const isDark = useTheme((s) => s.isDark);
  const { active, value, startedDate, dueDate } = item;
  return (
    <View
      className={`flex-row gap-2 items-center py-3 px-4 ${
        isDark
          ? "bg-slate-900 active:bg-slate-700/20"
          : "bg-slate-100  active:bg-slate-50"
      } rounded-lg `}
    >
      <View className="flex-row gap-2 flex-1">
        <IconButton
          iconSize={25}
          extraStyle="size-12 rounded-lg"
          iconName={"calendar-number-outline"}
          colors={
            isDark
              ? "bg-slate-900 active:bg-slate-700/20"
              : "bg-slate-200  active:bg-slate-50"
          }
        />
        <View className="">
          <Text className={`text-orange-500 font-semibold -mb-1 ${st}`}>
            {value}
          </Text>
          <Text
            className={`${isDark ? "text-slate-100" : "text-slate-900"} ${nd}`}
          >
            Ended: {dueDate}
          </Text>
          <Text
            className={`${isDark ? "text-slate-100" : "text-slate-900"} ${rd}`}
          >
            Started: {startedDate}
          </Text>
        </View>
      </View>
      <View className={`px-4 py-2 ${active ? "bg-green-500" : "bg-red-500"} rounded-full`}>
        <Text className={`text-slate-100 text-xs`}>{active ? 'Active' : 'Ended'}</Text>
      </View>
    </View>
  );
};

export default TermCard;

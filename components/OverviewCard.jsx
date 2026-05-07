import { View, Text, Pressable } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import useTheme from "@/stores/theme";
import { useRouter } from "expo-router";

const OverviewCard = ({
  item,
  className = "px-4 h-[100px] py-4",
  st = "text-sm",
  nd = "text-xl",
  rd = "text-[10px]",
  iconSize = 50,

  /* ================= NEW ================= */
  showDeactivate = false,
  onDeactivate,
}) => {
  const isDark = useTheme((s) => s.isDark);
  const { label, value, icon, dueDate } = item;
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(item.route)}
      className={`${className} flex-row ${
        isDark
          ? "bg-slate-900 active:bg-slate-700/20"
          : "bg-slate-100 active:bg-slate-50"
      }  rounded-xl`}
    >
      <View className="flex-row w-full relative">

        {/* ================= ICON ================= */}
        <Text
          className={`absolute bottom-0 right-0 ${
            isDark ? "text-slate-800" : "text-slate-300"
          }`}
        >
          <Ionicons name={icon} size={iconSize} />
        </Text>

        {/* ================= TEXT ================= */}
        <View>
          <Text
            className={`${
              isDark ? "text-slate-100" : "text-slate-900"
            } font-semibold ${st}`}
          >
            {label}
          </Text>

          <Text className={`text-orange-500 ${nd} font-bold`}>
            {value}
          </Text>

          {dueDate && (
            <Text className={`text-orange-500 ${rd}`}>
              Due: {dueDate}
            </Text>
          )}
        </View>

        {/* ================= DEACTIVATE BUTTON ================= */}
        {showDeactivate && (
          <Pressable
            onPress={onDeactivate}
            className="absolute top-2 flex-row items-center gap-1 right-2 bg-red-500/20 px-2 py-2 rounded-md active:bg-red-500/30"
          >
            <Ionicons name="close-circle-outline" size={16} color="#ef4444" />
            <Text className="text-sm text-red-500">Deactivate</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};

export default OverviewCard;
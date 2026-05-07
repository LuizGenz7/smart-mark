import { Pressable, Text, View } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import useTheme from "@/stores/theme";

const IconButton = ({
  icon: Icon = Ionicons,
  color = "slate-500",
  iconSize = 20,
  extraStyle = "rounded-lg size-10",
  action = () => {},
  iconName,
  colors = null,
  badge = false,
  badgeValue = '',
}) => {
  const isDark = useTheme((s) => s.isDark);

  const colorss = isDark
    ? "bg-slate-900 active:bg-slate-800"
    : "bg-slate-300 active:bg-slate-400/60";

  return (
    <Pressable
      className={`${extraStyle}  items-center justify-center ${colors ? colors : colorss} `}
      onPress={action}
    >
     { badge &&  <View className="absolute bg-orange-500 items-center justify-center size-2 rounded-full top-0 left-0">
        <Text className="text-[5px] text-white">{badgeValue}</Text>
      </View>}
      <Text className={`text-${color}`}>
        <Icon name={iconName} size={iconSize} />
      </Text>
    </Pressable>
  );
};

export default IconButton;

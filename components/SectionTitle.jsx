import { View, Text } from "react-native";
import React from "react";
import useTheme from "@/stores/theme";

const SectionTitle = ({label ='', className = ''}) => {
  const isDark = useTheme(s => s.isDark);
  return (
    <View className={className}>
      <Text className={`${ isDark ? 'text-slate-400' : 'text-slate-900'}  text-2xl font-semibold`}>
        {label}
      </Text>
    </View>
  );
};

export default SectionTitle;

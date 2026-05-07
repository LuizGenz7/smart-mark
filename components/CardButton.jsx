import { Text, Pressable } from "react-native";
import React, { useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";

const CardButton = ({
  label,
  icon,
  color,
  onPress,
  disabled,
  locked = '',
  text = '',
  className = "",
  isDark
}) => {
  // ✅ stable function
  const handlePress = useCallback(() => {
    if (disabled) return;
    onPress?.();
  }, [disabled, onPress]);

  
  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      className={`px-3 py-2 rounded-lg ${className} flex-row gap-2 items-center justify-center ${
        disabled ? `${locked}` : `${color}`
      }`}
    >
      <Text className={`${disabled ? isDark ? 'text-slate-500' : 'text-slate-300/80' : 'text-slate-100'} text-sm`}>
        <Ionicons name={icon} size={20}/>
      </Text>

      <Text className={`${disabled ? isDark ? 'text-slate-500' : 'text-slate-300/80' : 'text-slate-100'}  text-sm`}>
        {label ?? "N/A"}
      </Text>
    </Pressable>
  );
};

// ✅ prevent unnecessary re-renders
export default React.memo(CardButton);
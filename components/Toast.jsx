import { View, Text, Animated } from "react-native";
import useToast from "@/stores/toast";
import { useEffect, useRef } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import useTheme from "@/stores/theme";

export default function Toast() {
  const { visible, message, type } = useToast();
  const insets = useSafeAreaInsets();

  const slideAnim = useRef(new Animated.Value(-100)).current;
  const isDark = useTheme((s) => s.isDark);

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!visible) return null;

  const icon =
    type === "success"
      ? "checkmark-circle-outline"
      : type === "error"
        ? "close-circle-outline"
        : "information-circle-outline";

  const iconColor =
    type === "success" ? "green" : type === "error" ? "red" : "orange";
    const border =
    type === "success" ? "border-green-500" : type === "error" ? "border-red-500" : "border-orange-500";

  return (
    <Animated.View
      style={{
        transform: [{ translateY: slideAnim }],
        top: insets.top + 10,
      }}
      className={`absolute left-4 right-4 z-50 p-3 rounded-lg ${isDark ? " bg-slate-950" : "bg-slate-100"} border-[0.5px] ${border}`}
    >
      <View className="flex-row items-center justify-center gap-2">
        <Text className={`text-${iconColor}-500`}>
          <Ionicons name={icon} size={15} />
        </Text>

        <Text className={`text-${iconColor}-500 text-center text-xs`}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}

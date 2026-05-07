import { Ionicons } from "@expo/vector-icons";
import { Text } from "react-native";
import { Pressable, View } from "react-native";

const Base = ({
  isDark,
  icon,
  title,
  message,
  badge,
  btn = false,
  action = () => {},
  text = "",
  isIcon = true
}) => (
  <View
    className={`flex-1 px-6 items-center justify-center pb-20 ${
      isDark ? "bg-slate-950" : "bg-slate-200"
    }`}
  >
    { isIcon && <View className="w-20 h-20 rounded-full items-center justify-center mb-6 bg-slate-800">
      <Text className={`${isDark ? "text-slate-500" : "text-slate-400"}`}>
        <Ionicons name={icon} size={36} />
      </Text>
    </View>}

    <Text
      className={`text-xl font-semibold text-center mb-2 ${
        isDark ? "text-slate-100" : "text-slate-900"
      }`}
    >
      {title}
    </Text>

    <Text
      className={`text-sm text-center leading-6 ${
        isDark ? "text-slate-500" : "text-slate-600"
      }`}
    >
      {message}
    </Text>

    <View
      className={`mt-6 px-4 py-2 rounded-full ${
        isDark ? "bg-slate-900" : "bg-slate-300"
      }`}
    >
      <Text
        className={`text-xs font-medium ${
          isDark ? "text-slate-500" : "text-slate-700"
        }`}
      >
        {badge}
      </Text>
    </View>
    {btn && (
      <View className="mt-4">
        <Pressable
          onPress={action}
          className="px-6 py-2 rounded-full bg-orange-500 active:bg-orange-400"
        >
          <Text className="text-slate-100">Logout</Text>
        </Pressable>
      </View>
    )}
  </View>
);

export default Base;

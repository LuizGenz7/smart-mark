import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TextInput } from "react-native-gesture-handler";
import useTheme from "@/stores/theme";

const SearchBar = ({
  value,
  onChangeText,
  placeholder = "Search pupil",
  onSubmit,
}) => {
  const isDark = useTheme((s) => s.isDark);

  return (
    <View
      className={`${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } flex-row items-center gap-2 px-6 rounded-xl py-1`}
    >
      <Text className="text-slate-500">
        <Ionicons name="search-outline" size={20} />
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        className={`flex-1 ${
          isDark ? "text-slate-100" : "text-slate-900"
        } placeholder:text-slate-500`}
      />
    </View>
  );
};

export default SearchBar;
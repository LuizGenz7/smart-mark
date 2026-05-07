import { View, Text, Pressable } from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet"; // ✅ IMPORTANT
import useTheme from "@/stores/theme";

const CustomSheetInput = ({
  secureTextEntry = false,
  className = "px-3 outline-none border-slate-500 rounded-xl shrink-0 border",
  leftIcon = false,
  rightIcon = false,
  iconName = "pencil",
  isTextArea = false,
  label = "",
  placeholder = "",
  value,
  onChangeText,
  onSubmitEditing = null,
  ref = null,
  returnKeyType = "done",
  keyboardType = "default",
  onFocus= () => {},
}) => {
  const [hide, setHide] = useState(true);
  const [height, setHeight] = useState(100);
  const MAX_HEIGHT = 150;
  const isDark = useTheme(s => s.isDark);

  return !isTextArea ? (
    <View onFocus={onFocus}
      className={`w-full flex-row items-center ${secureTextEntry && leftIcon ? "px-1" : "px-3"} ${leftIcon && "pr-3"} ${secureTextEntry && "pl-3"} outline-none border-slate-700  rounded-xl shrink-0 border-[1px] focus:border-orange-500`}
    >
      {leftIcon && (
        <Pressable
          onPress={() => setHide((prev) => !prev)}
          className="items-center rounded-full justify-center size-8"
        >
          <Ionicons name={iconName} size={20} color="#64748B" />
        </Pressable>
      )}

      {/* ✅ REPLACED */}
      <BottomSheetTextInput
        ref={ref}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry && hide}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        className="flex-1 text-gray-50 placeholder:text-slate-500 py-4"
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />

      {secureTextEntry && (
        <Pressable
          onPress={() => setHide((prev) => !prev)}
          className="rounded-full items-center justify-center size-10"
        >
          <Ionicons
            name={!hide ? "eye-off-outline" : "eye-outline"}
            size={20}
            color="#64748B"
          />
        </Pressable>
      )}
    </View>
  ) : (
    <View className={`w-full flex-row items-start ${className}`}>
      {leftIcon && (
        <Pressable
          onPress={() => setHide((prev) => !prev)}
          className="items-center rounded-full justify-center size-8 mt-2"
        >
          <Ionicons name={iconName} size={20} color="#64748B" />
        </Pressable>
      )}

      {/* ✅ REPLACED */}
      <BottomSheetTextInput
        multiline
        style={{ height: Math.min(height, MAX_HEIGHT) }}
        onContentSizeChange={(e) => setHeight(e.nativeEvent.contentSize.height)}
        className="flex-1 text-slate-950 text-gray-50 placeholder:text-slate-500 py-4"
        textAlignVertical="top"
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />

      {rightIcon && (
        <Pressable className="items-center rounded-full justify-center size-8 mt-2">
          <Ionicons name={iconName} size={20} color="#64748B" />
        </Pressable>
      )}
    </View>
  );
};

export default CustomSheetInput;

import { View, Text, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import useTheme from "@/stores/theme";

const CustomInput = ({
  secureTextEntry = false,
  className = 'px-3 outline-none border-slate-500  rounded-xl shrink-0 border-[0.5px] focus:border-orange-500',
  leftIcon = false,
  rightIcon = false,
  iconName = 'pencil',
  isTextArea = false,
  label = "",
  placeholder = "",
  value,
  onChangeText,
  onSubmitEditing = null,
  ref = null,
  returnKeyType = "done",
  keyboardType = "default",
  readOnly = false,
  py = 'py-4'
}) => {
  const [hide, setHide] = useState(true);
  const [height, setHeight] = useState(100);
  const MAX_HEIGHT = 150;
  const isDark = useTheme(s => s.isDark);

  return !isTextArea ? (
    <View
      className={`w-full flex-row items-center ${secureTextEntry && leftIcon ? "px-1" : "px-3"} ${ (leftIcon) && 'pr-3'} ${ (secureTextEntry) && 'pl-3'} outline-none ${isDark ? "border-slate-700" : "border-slate-300"}  rounded-xl shrink-0 border-[0.8px] focus:border-orange-500`}
    >
      {leftIcon && (
        <Pressable
          onPress={() => {
            setHide((prev) => !prev);
          }}
          className="items-center rounded-full justify-center size-8"
        >
          <Ionicons
            name={iconName}
            size={20}
            color="#64748B"
          />
        </Pressable>
      )}
      <TextInput
        ref={ref}
        editable={!readOnly}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry && hide}
  
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        className={`flex-1 ${isDark ? 'text-slate-300' : 'text-slate-950'} placeholder:text-slate-500 ${py} outline-none`}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      {secureTextEntry && (
        <Pressable
          onPress={() => {
            setHide((prev) => !prev);
          }}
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
    <View className={`w-full flex-row items-start ${className} `}>
      {leftIcon && (
        <Pressable
          onPress={() => {
            setHide((prev) => !prev);
          }}
          className="items-center rounded-full justify-center size-8 mt-2"
        >
          <Ionicons
            name={iconName}
            size={20}
            color="#64748B"
          />
        </Pressable>
      )}

      <TextInput
        multiline
        style={{ height: Math.min(height, MAX_HEIGHT) }}
        onContentSizeChange={(e) => setHeight(e.nativeEvent.contentSize.height)}
        className="flex-1 text-slate-500 placeholder:text-slate-500 py-4 outline-none"
        textAlignVertical="top"
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      {rightIcon && (
        <Pressable
          onPress={() => {
            setHide((prev) => !prev);
          }}
          className="items-center rounded-full justify-center size-8 mt-2"
        >
          <Ionicons
            name={iconName}
            size={20}
            color="#64748B"
          />
        </Pressable>
      )}
    </View>
  );
};

export default CustomInput;

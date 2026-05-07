import { View, Text, Pressable, ActivityIndicator } from "react-native";
import React from "react";

const PrimaryButton = ({
  icon: Icon,
  iconName = "",
  iconColor = "text-slate-100",
  size = 20,
  text = "Button",
  addStyle = "",
  textColor = "text-white",
  bgColor = "bg-orange-500",
  activeColor = "bg-orange-400",
  onPress = () => {},
  loading = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      className={`${bgColor} ${addStyle} w-full gap-2 active:${activeColor} flex flex-row   justify-center items-center  px-3 py-3 rounded-xl`}
    >
      {(Icon && !loading ) &&<Text className={`${iconColor}`}><Icon name={iconName} size={size}/></Text>}
      { loading && (<ActivityIndicator color={'white'} /> )}
      {!loading && (
        <Text className={`${textColor} text-center font-semibold text-xl`}>
          {text}
        </Text>
      )}
    </Pressable>
  );
};

export default PrimaryButton;

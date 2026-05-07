import useModal from "@/stores/modal";
import React from "react";
import { View, Modal, Text, Pressable } from "react-native";
import CardButton from "./CardButton";
import useTheme from "@/stores/theme";
import usePupils from "@/stores/pupils";

const AppModal = ({ animationType = "slide" }) => {
  const { isOpen, content, closeModal, action } = useModal();
  const err = usePupils((s) => s.error);
  const isDark = useTheme((s) => s.isDark);

  const buttons = [
    {
      id: 1,
      label: "Cancel",
      icon: "close-outline",
      color: "bg-slate-700 active:bg-slate-600",
      onPress: () => closeModal(),
    },
    {
      id: 2,
      label: "Delete",
      icon: "trash-outline",
      color: "bg-red-500 active:bg-red-400",
      onPress: () => {
        closeModal();
        action?.();
      },
    },
  ];

  return (
    <Modal
      visible={isOpen}
      animationType={animationType}
      transparent={true}
      onRequestClose={closeModal}
    >
      <Pressable onPress={closeModal} className="flex-1 justify-center items-center bg-black/50 p-8">
        <View
          className={`${
            isDark ? "bg-slate-800 border border-slate-700" : "bg-slate-200"
          } rounded-xl px-4 w-[90%] items-center py-4`}
        >
          {/* Content */}
          <View className="items-center">

            <Text
              className={`${
                isDark ? "text-slate-200" : "text-slate-900"
              } text-center mt-2`}
            >
              {content}
            </Text>
          </View>

          {/* Buttons */}
          <View className="flex-row mt-3 gap-2">
            {buttons.map((b) => (
              <CardButton
               className="flex-1"
                key={b.id}
                label={b.label}
                icon={b.icon}
                color={b.color}
                onPress={b.onPress}
                disabled={false}
              />
            ))}
          </View>
          {err && (
            <Text className="text-red-500 text-sm mt-2">
              Error: {err}
            </Text>
          )}
        </View>
      </Pressable>
    </Modal>
  );
};

export default AppModal;
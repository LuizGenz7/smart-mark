import { View, Text, Pressable } from "react-native";
import React from "react";
import CardButton from "./CardButton";
import { useBottomSheet } from "@/stores/bottomSheet";
import PupilProfile from "./PupilProfile";
import EditPupil from "./EditPupil";
import useModal from "@/stores/modal";
import useTheme from "@/stores/theme";
import usePupils from "@/stores/pupils";
import useAuth from "@/stores/auth";
import useToast from "@/stores/toast";
import useNetwork from "@/stores/network";

const PupilCard = ({ item }) => {
  const openSheet = useBottomSheet((s) => s.open);
  const openModal = useModal((s) => s.openModal);
  const deletePupil = usePupils((s) => s.deletePupil);
  const showToast = useToast(s => s.show);
  const isConnected = useNetwork(s => s.isConnected);
  const user = useAuth((s) => s.user);

  const isDark = useTheme((s) => s.isDark);

  const [fname, lname] = item.name.split(" ");

  const buttons = [
    {
      id: 1,
      label: "Edit",
      icon: "pencil-outline",
      color: "bg-green-500 active:bg-green-400",
      onPress: () => openSheet(<EditPupil item={item} />),
    },
    {
      id: 2,
      label: "Delete",
      icon: "trash-outline",
      color: "bg-red-500 active:bg-red-400",
      onPress: () =>
        openModal(`Confirm deleting ${item.name}?`, async () => {
          if (!isConnected) {
            showToast("You are offline", "error");
            return;
          }
          deletePupil(user, item.id);
        }),
    },
  ];

  return (
    <Pressable
      onPress={() => openSheet(<PupilProfile item={item} />)}
      className={`px-6 py-6 gap-2 rounded-xl items-center flex-row ${
        isDark
          ? "bg-slate-900 active:bg-slate-700/20"
          : "bg-slate-100 active:bg-slate-50/20"
      } mb-4`}
    >
      <View className="flex-1">
        <Text
          className={`${
            isDark ? "text-slate-200" : "text-slate-900"
          } font-medium text-lg tracking-widest`}
          numberOfLines={1}
        >
          {lname || fname}
        </Text>

        <Text className="text-slate-500 text-sm" numberOfLines={1}>
          {fname}
        </Text>
      </View>

      <View className="flex-row gap-1">
        {buttons.map((b) => (
          <CardButton
            key={b.id}
            label={b.label}
            icon={b.icon}
            color={b.color}
            onPress={b.onPress}
            disabled={false}
          />
        ))}
      </View>
    </Pressable>
  );
};

export default PupilCard;

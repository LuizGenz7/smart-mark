import { View, Text, Pressable } from "react-native";
import React, { useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";

import useTeachers from "@/stores/teachers";
import useClasses from "@/stores/classes";
import useModal from "@/stores/modal";
import useNetwork from "@/stores/network";

const ClassCard = React.memo(({ item, sch }) => {
  const teachers = useTeachers((s) => s.teachers);
  const deleteClass = useClasses((s) => s.deleteClass);
  const openModal = useModal((s) => s.openModal);
  const isConnected = useNetwork((s) => s.isConnected);

  /* ================= MEMO COUNT ================= */
  const total = useMemo(() => {
    return teachers.reduce((acc, t) => {
      return t.classId === item.id ? acc + 1 : acc;
    }, 0);
  }, [teachers, item.id]);

  /* ================= DELETE ================= */
  const handleDelete = () => {
    openModal(`Confirm deleting ${item.name}?`, async () => {
      if (!isConnected) return;

      deleteClass(sch, item.id);
    });
  };

  return (
    <View className=" px-4 py-6 bg-slate-900 rounded-lg mb-4">

      {/* CLASS NAME */}
      <Text className="text-orange-500 text-xl font-bold">
        {item.name}
      </Text>

      {/* TEACHER COUNT */}
      <View className="flex-row mt-1 items-center gap-2">
        <Ionicons name="people-outline" size={20} color="#64748b" />
        <Text className="text-slate-500">
          {total === 0 ? "No" : total} Teachers
        </Text>
      </View>

      {/* BACKGROUND ICON */}
      <Text className="absolute bottom-2 right-4 text-slate-800">
        <Ionicons name="people-outline" size={50} />
      </Text>

      {/* DELETE BUTTON */}
      <Pressable
        onPress={handleDelete}
        className="absolute top-2 right-4 flex-row items-center bg-red-500/10 px-2 py-2 rounded-lg active:bg-red-500/20"
      >
        <Ionicons name="trash-outline" size={15} color="#ef4444" />
        <Text className="text-sm text-red-500 ml-1">Delete</Text>
      </Pressable>

    </View>
  );
});

export default ClassCard;
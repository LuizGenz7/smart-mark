import { View, Text, Pressable, FlatList } from "react-native";
import React, { useState } from "react";

import useTheme from "@/stores/theme";
import SectionTitle from "@/components/SectionTitle";
import CustomInput from "@/components/CustomInput";
import ClassCard from "@/components/ClassCard";
import useClasses from "@/stores/classes";
import useAuth from "@/stores/auth";

const Classes = () => {
  const isDark = useTheme((s) => s.isDark);
  const classes = useClasses((s) => s.classes);
  const user = useAuth((s) => s.user);
  const addClass = useClasses((s) => s.addClass);

  const [name, setName] = useState("");

  const renderItem = ({ item }) => (
    <ClassCard item={item} sch={user.schoolId} />
  );

  const keyExtractor = (item) => item.id;

  const handleAdd = async () => {
    if (!name.trim()) return;

    await addClass(user.schoolId, name.trim());
    setName("");
  };

  return (
    <View
      className={`flex-1 px-4 ${
        isDark ? "bg-slate-950" : "bg-slate-200"
      }`}
    >
      <FlatList
        data={classes}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}

        /* ================= HEADER ================= */
        ListHeaderComponent={
          <View className="items-center">
            <SectionTitle label="Classes" className="mb-4" />

            <View className="w-full mb-6">
              <CustomInput
                py="1"
                placeholder="Enter class name e.g (Grade 12C)"
                value={name}
                onChangeText={setName}
              />

              <Pressable
                onPress={handleAdd}
                className="mt-4 bg-orange-500 py-3 rounded-lg active:bg-orange-400"
              >
                <Text className="text-white text-center font-semibold text-xs">
                  Add Class
                </Text>
              </Pressable>
            </View>
          </View>
        }
      />
    </View>
  );
};

export default Classes;
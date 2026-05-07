import { View, Text, ScrollView } from "react-native";
import React from "react";
import useTheme from "@/stores/theme";
import SectionTitle from "@/components/SectionTitle";
import TeacherCard from "@/components/TeacherCard";
import AppFlatList from "@/components/CustomScrollList";
import useTeachers from "@/stores/teachers";

const Teachers = () => {
  const isDark = useTheme((s) => s.isDark);
  const teachers = useTeachers(s => s.teachers);
  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} px-2 flex-1`}>
      <AppFlatList
        data={teachers}
        cols={2}
        keyExtractor={(item) => item.id}
        header={<SectionTitle label="Teachers" className="mb-4" />}
        renderItem={({item}) => <TeacherCard item={item}  />}
        
      />
    </View>
  );
};

export default Teachers;

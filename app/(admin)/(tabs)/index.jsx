import { View, ScrollView } from "react-native";
import React from "react";
import useTheme from "@/stores/theme";
import SectionTitle from "@/components/SectionTitle";
import { FlatGrid } from "react-native-super-grid";
import OverviewCard from "@/components/OverviewCard";
import { Ionicons } from "@expo/vector-icons";
import PrimaryButton from "@/components/PrimaryButton";
import { Redirect, router } from "expo-router";

import useAccessStore from "@/stores/checkAccess";
import useAuth from "@/stores/auth";
import useNetwork from "@/stores/network";
import useTerm from "@/stores/term";

/* ================= UTILS ================= */
import { getToday } from "@/utils/getToday";
import { compareDates } from "@/utils/dateDifference";
import NoTerm from "@/components/Term";
import useTeachers from "@/stores/teachers";
import useClasses from "@/stores/classes";

const AdminDashboard = () => {
  const isDark = useTheme((s) => s.isDark);
  const teachers = useTeachers(s => s.teachers);
  const classes = useClasses(s => s.classes);

  const { isOverdue, isDeactivated } = useAccessStore();
  const user = useAuth((s) => s.user);
  const isConnected = useNetwork((s) => s.isConnected);

  const termInfo = useTerm((s) => s.activeTerm);

  /* ================= TERM VALIDATION ================= */
  const isInvalid = !termInfo?.id || !termInfo?.begin || !termInfo?.end;

  const isFutureTerm =
    termInfo?.begin && compareDates(getToday(), termInfo.begin);

  const isEndTerm =
    termInfo?.end && compareDates(termInfo.end, getToday());

  const term = {
    id: termInfo?.id || 1,
    label: "Active Term",
    value: termInfo?.activeTerm || "No Active Term",
    dueDate: termInfo?.end || "N/A",
    icon: "calendar-outline",
    route: "/terms",
  };

  /* ================= GUARDS ================= */

  if (isOverdue || isDeactivated) {
    return <Redirect href="/(teacher)/noaccess" />;
  }

  if (isInvalid || isFutureTerm || isEndTerm) {
    return (
      <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
        <NoTerm />
      </View>
    );
  }

  const data = [
    {
      id: 1,
      label: "Total Teachers",
      value: teachers.length || 0,
      icon: "people-outline",
      route: "/teachers",
    },
    {
      id: 2,
      label: "Sign-Up Codes",
      value: 15,
      icon: "key-outline",
      route: "/admin/",
    },
    {
      id: 3,
      label: "Total Classes",
      value: classes.length || 0,
      icon: "school-outline",
      route: "/classes",
    },
    {
      id: 4,
      label: "Payment Status",
      value: isOverdue ? 'Not Active' : "Active",
      dueDate: "26/08/26",
      icon: "card-outline",
      route: "/admin/",
    },
  ];

  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerStyle={{ alignItems: "center", marginTop: 16 }}
      >
        <SectionTitle label="Overview" className="mb-4" />

        <View className="w-full px-4">
          <OverviewCard
            item={term}
            className="h-[150px] px-4 py-6"
            nd="text-3xl"
            rd="text-sm"
            iconSize={100}
          />
        </View>

        <FlatGrid
          scrollEnabled={false}
          data={data}
          renderItem={({ item }) => <OverviewCard item={item} />}
        />

        <View className="px-4 w-full">
          <PrimaryButton
            text="Generate Reports"
            bgColor={`${isDark ? "bg-slate-900" : "bg-slate-100"}`}
            activeColor={`${isDark ? "bg-slate-700/20" : "bg-slate-50"}`}
            textColor="text-orange-500"
            icon={Ionicons}
            onPress={() => router.push("/admin/reports")}
            iconName="albums-outline"
            iconColor="text-orange-500"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default AdminDashboard;
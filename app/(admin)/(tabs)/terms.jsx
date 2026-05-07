import { View, Text, ScrollView } from "react-native";
import React from "react";

import SectionTitle from "@/components/SectionTitle";
import useTheme from "@/stores/theme";
import OverviewCard from "@/components/OverviewCard";
import CustomList from "@/components/CustomList";
import TermCard from "@/components/TermCard";
import PrimaryButton from "@/components/PrimaryButton";
import { Ionicons } from "@expo/vector-icons";
import { useBottomSheet } from "@/stores/bottomSheet";
import AddTerm from "@/components/AddTerm";
import useTerm from "@/stores/term";
import { formatDateDDMMYYYYString } from "@/utils/formatDate";

const Terms = () => {
  const isDark = useTheme((s) => s.isDark);
  const openSheet = useBottomSheet((s) => s.open);
  const { activeTerm, terms } = useTerm();
  /* ================= MOCK DATA ================= */
  const termsData = [
    {
      id: 1,
      active: true,
      label: "Active Term",
      value: "Term 1 2026",
      dueDate: formatDateDDMMYYYYString(activeTerm?.end) || "N/A",
      startedDate: "05/12/26",
      icon: "calendar-outline",
    },
    {
      id: 2,
      active: false,
      label: "Upcoming Term",
      value: "Term 2 2026",
      dueDate: "10/08/26",
      startedDate: "05/12/26",
      icon: "calendar-outline",
    },
  ];

  const activeTermData = {
    id: 1,
    active: true,
    label: "Active Term",
    value: activeTerm.activeTerm,
    dueDate: formatDateDDMMYYYYString(activeTerm?.end) || "N/A",
    startedDate: "05/12/26",
    icon: "calendar-outline",
  };

  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="items-center px-4 mt-4 pb-10"
      >
        <SectionTitle label="Terms" className="mb-4" />

        {/* ================= ACTIVE TERM ================= */}
        <View className="w-full">
          {activeTerm ? (
            <OverviewCard
              item={activeTermData}
              className="h-[150px] px-4 py-6"
              nd="text-3xl"
              rd="text-xs"
              iconSize={100}
              showDeactivate
              
            />
          ) : (
            <View className="items-center justify-center gap-3 py-6">
              <Text
                className={`${
                  isDark ? "text-slate-100" : "text-slate-900"
                } text-sm`}
              >
                No active term
              </Text>

              <PrimaryButton
                onPress={() => openSheet(<AddTerm />)}
                icon={Ionicons}
                iconName="calendar-number-outline"
                text="Add Term"
              />
            </View>
          )}
        </View>

        {/* ================= ADD TERM BUTTON (ALWAYS AVAILABLE) ================= */}
        <View className="w-full mt-6">
          <PrimaryButton
            onPress={() => openSheet(<AddTerm />)}
            icon={Ionicons}
            iconName="add-circle-outline"
            text="Create New Term"
            bgColor="bg-orange-500"
            activeColor="bg-orange-400"
          />
        </View>

        {/* ================= PAST TERMS ================= */}
        {termsData?.length > 0 && (
          <View className="mt-6 items-start w-full">
            <Text
              className={`${
                isDark ? "text-slate-100" : "text-slate-900"
              } font-semibold mb-2 ml-1`}
            >
              All Terms
            </Text>

            <CustomList
              data={termsData}
              card={TermCard}
              main="No past terms"
              sub="Ended terms are auto shown here."
              scroll={false}
              separator={View}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default Terms;

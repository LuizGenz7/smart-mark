import React, { useState, useMemo, useCallback } from "react";
import { View, Text, FlatList, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import useTheme from "@/stores/theme";

/* ================= FAQ DATA ================= */
export const smartMarkFAQs = [
  {
    id: "1",
    question: "What is Smart Mark?",
    answer:
      "Smart Mark is a school management system focused on attendance marking, pupil management, monthly reports, and term reports.",
  },
  {
    id: "2",
    question: "Which features are currently available?",
    answer:
      "The app currently supports attendance marking, pupil management, monthly reports, and term performance reports.",
  },
  {
    id: "3",
    question: "Can I mark attendance?",
    answer:
      "Yes. Teachers can mark daily attendance for their assigned classes.",
  },
  {
    id: "4",
    question: "What reports are available?",
    answer:
      "You can access monthly reports and term reports for pupils and classes.",
  },
  {
    id: "5",
    question: "Can I manage pupils?",
    answer:
      "Yes. Teachers and admins can view and manage pupil records depending on permissions.",
  },

  /* ================= DEVICE / TECH SUPPORT ================= */

  {
    id: "6",
    question: "Is Smart Mark available on iOS?",
    answer: "No. Smart Mark currently runs only on Android devices.",
  },
  {
    id: "7",
    question: "What Android version is required?",
    answer:
      "Smart Mark supports Android 7.0 (Nougat) and above for best performance and compatibility.",
  },
  {
    id: "8",
    question: "Will it work on low-end phones?",
    answer:
      "Yes, but performance may vary. Devices with at least 2GB RAM are recommended.",
  },
  {
    id: "9",
    question: "Does Smart Mark need internet all the time?",
    answer:
      "Yes, most features require internet. Some cached data may still be visible offline.",
  },
  {
    id: "11",
    question: "What should I do if the app crashes or freezes?",
    answer:
      "Restart the app, clear background apps, and ensure your device meets the minimum requirements.",
  },
  {
    id: "12",
    question: "Who can use the app?",
    answer: "Teachers and school administrators assigned by the school system.",
  },
  {
    id: "13",
    question: "How do I get support?",
    answer:
      "Contact your school administrator or use the support option in the app.",
  },
  {
    id: "14",
    question: "Why is the Smart Mark app large in size?",
    answer:
      "The app includes images, icons, and required system libraries for offline performance and stability. It is also a 2-in-1 system (Teacher and Admin features combined), which adds extra functionality and modules. We are actively optimizing assets and removing unused modules to reduce size in upcoming updates.",
  },
];

/* ================= ITEM ================= */
const FAQItem = ({ item, activeId, setActiveId, isDark }) => {
  const isOpen = activeId === item.id;

  return (
    <View
      className={`p-4 rounded-xl mb-3 ${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } ${isOpen ? "border border-orange-500" : ""}`}
    >
      {/* QUESTION */}
      <Pressable
        onPress={() => setActiveId(isOpen ? null : item.id)}
        className="flex-row items-center justify-between"
      >
        <Text
          className={`text-base font-semibold flex-1 pr-3 ${
            isDark ? "text-slate-100" : "text-slate-900"
          }`}
        >
          {item.question}
        </Text>

        <Ionicons
          name="chevron-down"
          size={20}
          color={isDark ? "#94a3b8" : "#475569"}
          style={{
            transform: [{ rotate: isOpen ? "180deg" : "0deg" }],
          }}
        />
      </Pressable>

      {/* ANSWER */}
      {isOpen && (
        <View className="mt-3">
          <Text
            className={`text-sm leading-5 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {item.answer}
          </Text>
        </View>
      )}
    </View>
  );
};

/* ================= SCREEN ================= */
export default function FAQ() {
  const isDark = useTheme((s) => s.isDark);
  const [activeId, setActiveId] = useState(null);

  const renderItem = useCallback(
    ({ item }) => (
      <FAQItem
        item={item}
        activeId={activeId}
        setActiveId={setActiveId}
        isDark={isDark}
      />
    ),
    [activeId, isDark],
  );

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <FlatList
        data={smartMarkFAQs}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        ListHeaderComponent={
          <View className="w-full mt-4 mb-4 items-center">
            <Text
              className={`text-xl font-bold ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Frequently Asked Questions
            </Text>

            <Text
              className={`text-sm mt-2 text-center ${
                isDark ? "text-slate-500" : "text-slate-700"
              }`}
            >
              Tap a question to view the answer
            </Text>
          </View>
        }
      />
    </View>
  );
}

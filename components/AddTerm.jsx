import { View, Text, Platform } from "react-native";
import React, { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import PrimaryButton from "./PrimaryButton";
import CustomSheetInput from "./CustomSheetInput";
import useTheme from "@/stores/theme";
import { getDateDifference } from "@/utils/dateDifference";

const AddTerm = () => {
  const [term, setTerm] = useState({
    name: "",
    startDate: new Date(),
    endDate: new Date(),
  });

  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const isDark = useTheme((s) => s.isDark);

  // 🔁 Update helpers
  const updateTerm = (key, value) => {
    setTerm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const onChangeStart = (event, selectedDate) => {
    setShowStart(false);
    if (selectedDate) {
      updateTerm("startDate", selectedDate);
    }
  };

  const onChangeEnd = (event, selectedDate) => {
    setShowEnd(false);
    if (selectedDate) {
      updateTerm("endDate", selectedDate);
    }
  };

  return (
    <View className="flex-1 items-center py-4">
      {/* Title */}
      <Text
        className={`${
          isDark ? "text-slate-100" : "text-slate-900"
        } font-semibold my-2`}
      >
        Add Term
      </Text>

      {/* TERM NAME */}
      <View className="mb-4 w-full">
        <Text className="text-slate-500 text-sm ml-2 mb-2">Term Name</Text>
        <CustomSheetInput
          placeholder="e.g Term 1 2026"
          value={term.name}
          onChangeText={(text) => updateTerm("name", text)}
        />
      </View>

      {/* START DATE */}
      <View className="mb-4 w-full">
        <Text className="text-slate-500 text-sm ml-2 mb-2">Start Date</Text>
        <CustomSheetInput
          placeholder="Select start date"
          value={term.startDate.toDateString()}
          onFocus={() => setShowStart(true)}
        />
      </View>

      {/* END DATE */}
      <View className="mb-4 w-full">
        <Text className="text-slate-500 text-sm ml-2 mb-2">End Date</Text>
        <CustomSheetInput
          placeholder="Select end date"
          value={term.endDate.toDateString()}
          onFocus={() => setShowEnd(true)}
        />
      </View>

      {/* DATE PICKERS */}
      {showStart && (
        <DateTimePicker
          value={term.startDate}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChangeStart}
        />
      )}

      {showEnd && (
        <DateTimePicker
          value={term.endDate}
          mode="date"
          minimumDate={term.startDate}
          onChange={onChangeEnd}
        />
      )}

      {/* SAVE BUTTON */}
      <PrimaryButton
        text="Add Term"
        onPress={() => {
          const diff = getDateDifference(term.startDate, term.endDate);
          
          // 👉 send to Firebase here
        }}
      />
    </View>
  );
};

export default AddTerm;
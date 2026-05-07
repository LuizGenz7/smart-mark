import useTheme from "@/stores/theme";
import React from "react";
import { Text, View } from "react-native";

const ReportCard = ({ item = {}, pupils = [] }) => {
  const isDark = useTheme((s) => s.isDark);

  const pupil = pupils.find(
    (p) => String(p.id) === String(item.pupilId)
  );

  const boxes = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  const getColor = (status) => {
    if (status === "present") return "bg-green-500";
    if (status === "absent") return "bg-red-500";
    if (status === "sick") return "bg-orange-500";
    if (status === "holiday") return "bg-blue-500";
    return isDark ? "bg-slate-600" : "bg-slate-300";
  };

  const presentCount = Object.values(item.days || {}).filter(
    (s) => s === "present"
  ).length;

  return (
    <View
      className={`px-6 py-6 gap-3 rounded-xl ${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } mb-4`}
    >
      {/* NAME */}
      <View>
        <Text
          className={`${
            isDark ? "text-slate-200" : "text-slate-900"
          } font-medium text-lg`}
          numberOfLines={1}
        >
          {pupil?.name || "Unknown"}
        </Text>

        <Text className="text-slate-500 text-sm">
          Present: {presentCount} day(s)
        </Text>
      </View>

      {/* WEEK BOXES */}
      <View className="flex-row items-center gap-2">
        {boxes.map((day) => (
          <View
            key={day}
            className={`size-7 rounded-lg items-center justify-center ${getColor(
              item.days?.[day]
            )}`}
          >
            <Text className="text-white text-xs">
              {day[0]}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ReportCard;
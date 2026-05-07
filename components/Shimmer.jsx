import useTheme from "@/stores/theme";
import React from "react";
import { View } from "react-native";
import { Shimmer } from "react-native-fast-shimmer";

export const PupilCardShimmer = () => {
  const isDark = useTheme((s) => s.isDark);
  return (
    <View
      className={`w-full items-center flex-row py-6 justify-between px-4 gap-2 rounded-xl ${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } mb-4`}
      lassName="w-full px-6 py-6 gap-3 rounded-xl bg-slate-800 mb-4"
    >
      {/* NAME */}
      <View className="gap-2 w-[40%]">
        <View
          className={`${
            isDark ? "bg-slate-800" : "bg-slate-200"
          } w-[80%] rounded-lg overflow-hidden `}
        >
          <Shimmer
            linearGradients={[
              "transparent",
              isDark ? "#475569" : "#cbd5e1",
              "transparent",
            ]}
            style={{ width: "100%", height: 10 }}
          />
        </View>

        {/* STATUS */}
        <View
          className={`${
            isDark ? "bg-slate-800" : "bg-slate-200"
          } w-[40%] rounded-lg overflow-hidden `}
        >
          <Shimmer
            linearGradients={[
              "transparent",
              isDark ? "#475569" : "#cbd5e1",
              "transparent",
            ]}
            style={{ width: "100%", height: 7 }}
          />
        </View>
      </View>

      {/* BUTTON ROW */}
      <View className="flex-row w-[50%]  items-center gap-2 mt-2">
        {[1, 2].map((i) => (
          <View
            key={i}
            className={`${
              isDark ? "bg-slate-800" : "bg-slate-200"
            } w-[45%] rounded-lg overflow-hidden`}
          >
            <Shimmer
              linearGradients={[
                "transparent",
                isDark ? "#475569" : "#cbd5e1",
                "transparent",
              ]}
              style={{ width: "100%", height: 25 }}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const AttendanceCardShimmer = () => {
  const isDark = useTheme((s) => s.isDark);
  return (
    <View
      className={`w-full px-6 py-6 gap-2 rounded-xl ${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } mb-4`}
      lassName="w-full px-6 py-6 gap-3 rounded-xl bg-slate-800 mb-4"
    >
      {/* NAME */}
      <View
        className={`${
          isDark ? "bg-slate-800" : "bg-slate-200"
        } w-[60%] rounded-lg overflow-hidden `}
      >
        <Shimmer
          linearGradients={[
            "transparent",
            isDark ? "#475569" : "#cbd5e1",
            "transparent",
          ]}
          style={{ width: "100%", height: 13 }}
        />
      </View>

      {/* STATUS */}
      <View
        className={`${
          isDark ? "bg-slate-800" : "bg-slate-200"
        } w-[40%] rounded-lg overflow-hidden `}
      >
        <Shimmer
          linearGradients={[
            "transparent",
            isDark ? "#475569" : "#cbd5e1",
            "transparent",
          ]}
          style={{ width: "100%", height: 7 }}
        />
      </View>

      {/* SYNC ROW (small line) */}
      <View
        className={`${
          isDark ? "bg-slate-800" : "bg-slate-200"
        } w-[30%] rounded-lg overflow-hidden`}
      >
        <Shimmer
          linearGradients={[
            "transparent",
            isDark ? "#475569" : "#cbd5e1",
            "transparent",
          ]}
          style={{ width: "100%", height: 5 }}
        />
      </View>

      {/* BUTTON ROW */}
      <View className="flex-row items-center gap-2 mt-2">
        {[1, 2, 3].map((i) => (
          <View
            key={i}
            className={`${
              isDark ? "bg-slate-800" : "bg-slate-200"
            } w-[20%] rounded-lg overflow-hidden`}
          >
            <Shimmer
              linearGradients={[
                "transparent",
                isDark ? "#475569" : "#cbd5e1",
                "transparent",
              ]}
              style={{ width: "100%", height: 20 }}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

export default AttendanceCardShimmer;

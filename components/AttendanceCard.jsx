import useTheme from "@/stores/theme";
import React, { useMemo, useRef } from "react";
import { Text, View } from "react-native";
import CardButton from "./CardButton";
import { Ionicons } from "@expo/vector-icons";

const AttendanceCard = React.memo(({ item, record, mark, isDark }) => {
  const id = item.id;
  const isLocked = record?.isSync === true;

  /* ================= DEBUG RENDER COUNT ================= */
  const renderCount = useRef(0);
  renderCount.current += 1;

 

  /* ================= ACTIONS ================= */
  const onPresent = useMemo(() => {
    return () => {
      if (!isLocked) mark(id, "present");
    };
  }, [id, isLocked, mark]);

  const onAbsent = useMemo(() => {
    return () => {
      if (!isLocked) mark(id, "absent");
    };
  }, [id, isLocked, mark]);

  const onSick = useMemo(() => {
    return () => {
      if (!isLocked) mark(id, "sick");
    };
  }, [id, isLocked, mark]);

  /* ================= BUTTON CONFIG ================= */
  const buttons = useMemo(
    () => [
      {
        id: 1,
        label: "Present",
        icon: "checkmark-circle-outline",
        color: "bg-green-500 active:bg-green-400",
        text: "text-green-500",
        locked: "bg-green-300/20",
        action: onPresent,
      },
      {
        id: 2,
        label: "Absent",
        icon: "close-circle-outline",
        color: "bg-red-500 active:bg-red-400",
        text: "text-red-500",
        locked: "bg-red-300/20",
        action: onAbsent,
      },
      {
        id: 3,
        label: "Sick",
        icon: "medkit-outline",
        color: "bg-orange-500 active:bg-orange-400",
        text: "text-orange-500",
        locked: "bg-orange-300/20",
        action: onSick,
      },
    ],
    [onPresent, onAbsent, onSick]
  );

  return (
    <View
      className={`px-6 py-6 gap-2 rounded-xl ${
        isDark ? "bg-slate-900" : "bg-slate-100"
      } mb-4`}
    >
      <View>
        <Text
          className={`${
            isDark ? "text-slate-200" : "text-slate-900"
          } font-medium text-lg tracking-widest`}
        >
          {item.name}
        </Text>

        <Text className="text-slate-500 text-xs">
          Status: {record?.status ?? "Not marked"}
        </Text>

        {isLocked && (
          <View className="flex-row items-center gap-1">
            <Ionicons
              name="checkmark-done-outline"
              size={10}
              color="green"
            />
            <Text className="text-green-500 text-[10px]">
              Synced (locked)
            </Text>
          </View>
        )}
      </View>

      <View className="flex-row items-center gap-2">
        {buttons.map((b) => (
          <CardButton
            key={b.id}
            label={b.label}
            icon={b.icon}
            color={b.color}
            onPress={b.action}
            locked={b.locked}
            text={b.text}
            disabled={isLocked}
            isDark={isDark}
          />
        ))}
      </View>
    </View>
  );
});

export default AttendanceCard;
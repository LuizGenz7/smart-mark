import { View, Text, Image, Pressable } from "react-native";
import React, { useState, useEffect } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import useTeachers from "@/stores/teachers";
import useClasses from "@/stores/classes";
import useAuth from "@/stores/auth";

const EditTeacher = ({ item }) => {
  const teacher = item;
  const user = useAuth((s) => s.user);
  const classes = useClasses((s) => s.classes);

  const updateTeacherClass = useTeachers((s) => s.updateTeacherClass);
  const deleteTeacher = useTeachers((s) => s.deleteTeacher);
  const loading = useTeachers((s) => s.loading);

  const [form, setForm] = useState({ classId: "" });
  const [confirmAction, setConfirmAction] = useState(null); // "update" | "delete" | null

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  /* ================= INIT ================= */
  useEffect(() => {
    setForm({
      classId: teacher.classId || "",
    });
  }, [teacher]);

  /* ================= ACTIONS ================= */
  const handleUpdate = async () => {
    await updateTeacherClass(user.schoolId, teacher.uid, form.classId);
  };

  const handleDelete = async () => {
    await deleteTeacher(user.schoolId, teacher.uid);
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 16,
        paddingBottom: 40,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 w-full">

        {/* TITLE */}
        <Text className="text-xs text-center font-bold mb-4 text-orange-500">
          Edit Teacher
        </Text>

        {/* TEACHER INFO */}
        <View className="items-center mb-6">
          <Image
            className="w-28 h-28 rounded-full bg-slate-700"
            source={require("../assets/images/profile.webp")}
          />

          <Text className="text-slate-400 mt-2 text-sm font-semibold">
            {teacher.name}
          </Text>

          <Text className="text-slate-500 text-xs">
            {teacher.email}
          </Text>

          <Text className="text-orange-500 text-xs mt-1">
            Current Class:{" "}
            <Text className="text-slate-300">{teacher.classId}</Text>
          </Text>
        </View>

        {/* CLASS SELECT */}
        <View>
          <Text className="text-lg px-2 font-semibold text-slate-400 mb-2">
            Assign Class
          </Text>

          <View className="flex-row flex-wrap gap-2 mt-3">
            {classes.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => update("classId", c.id)}
                className={`px-3 py-2 rounded-lg ${
                  form.classId === c.id
                    ? "bg-orange-500"
                    : "bg-slate-800"
                }`}
              >
                <Text
                  className={`text-xs ${
                    form.classId === c.id
                      ? "text-white"
                      : "text-slate-300"
                  }`}
                >
                  {c.name}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* ACTION BUTTONS */}
          <View className="flex-row gap-2 mt-6">

            <Pressable
              onPress={() => setConfirmAction("update")}
              disabled={loading}
              className="flex-1 bg-orange-500 py-3 rounded-lg items-center active:bg-orange-400"
            >
              <Text className="text-white font-semibold text-xs">
                Update
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setConfirmAction("delete")}
              disabled={loading}
              className="flex-1 bg-red-500 py-3 rounded-lg items-center active:bg-red-400"
            >
              <Text className="text-white font-semibold text-xs">
                Delete
              </Text>
            </Pressable>

          </View>

          {/* CONFIRM BOX */}
          {confirmAction && (
            <View className="mt-4 p-4 rounded-xl bg-slate-800 border border-slate-700">

              <Text className="text-slate-200 text-sm font-semibold">
                {confirmAction === "update"
                  ? "Confirm updating teacher class?"
                  : "Confirm deleting this teacher?"}
              </Text>

              <View className="flex-row gap-2 mt-3">

                <Pressable
                  onPress={() => setConfirmAction(null)}
                  className="flex-1 py-2 rounded-lg bg-slate-700 items-center"
                >
                  <Text className="text-slate-300 text-xs">Cancel</Text>
                </Pressable>

                <Pressable
                  onPress={async () => {
                    setConfirmAction(null);
                    if (confirmAction === "update") {
                      await handleUpdate();
                    } else {
                      await handleDelete();
                    }
                  }}
                  className={`flex-1 py-2 rounded-lg items-center ${
                    confirmAction === "delete"
                      ? "bg-red-500"
                      : "bg-orange-500"
                  }`}
                >
                  <Text className="text-white text-xs font-semibold">
                    Confirm
                  </Text>
                </Pressable>

              </View>
            </View>
          )}

        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default EditTeacher;
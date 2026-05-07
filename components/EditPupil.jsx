import { View, Text, Image } from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import PrimaryButton from "./PrimaryButton";
import CustomInput from "./CustomInput";

import useAuth from "@/stores/auth";
import usePupils from "@/stores/pupils";
import useNetwork from "@/stores/network";
import useToast from "@/stores/toast";
import { useBottomSheet } from "@/stores/bottomSheet";
import useMarking from "@/stores/marking";

const PupilProfile = ({ item }) => {
  const user = useAuth((s) => s.user);

  const updatePupil = usePupils((s) => s.updatePupil);
  const loading = usePupils((s) => s.loading);
  const close = useBottomSheet(s => s.close);
  const isConnected = useNetwork((s) => s.isConnected);
  const showToast = useToast((s) => s.show);
  const isSync = useMarking(s => s.isAllSync);

  const pupil = {
    ...item,
    image:
      item.sex === "male"
        ? require("../assets/images/boy.webp")
        : require("../assets/images/girl.webp"),
  };

  const [form, setForm] = useState({
    pupilName: "",
    parentName: "",
    parentContact: "",
  });

  // 🔥 INPUT REFS (Auth style)
  const pupilRef = useRef(null);
  const parentRef = useRef(null);
  const contactRef = useRef(null);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  useEffect(() => {
    if (!item) return;

    setForm({
      pupilName: item.name || "",
      parentName: item.parent?.name || "",
      parentContact: item.parent?.contact || "",
    });
  }, [item]);

  const handleUpdate = async () => {
    // ❌ FIXED LOGIC (was reversed before)
    if (!isConnected) {
      showToast("You are offline", "error");
      return;
    }

    if (isSync) {
      showToast("Cannot edit pupil after submission", "warning");
      return;
    }

    await updatePupil(user, pupil.id, {
      pupilName: form.pupilName,
      parentName: form.parentName,
      parentContact: form.parentContact,
    });

    close();
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 16,
        paddingBottom: 40,
      }}
      enableOnAndroid={true}
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={20}
    >
      <View className="flex-1 w-full">

        {/* TITLE */}
        <Text className="text-xs text-center font-bold mb-4 text-orange-500">
          Editing Pupil Info
        </Text>

        {/* IMAGE + NAME */}
        <View className="items-center gap-2 justify-center mb-6">
          <Image className="w-28 h-28 rounded-full" source={pupil.image} />

          <CustomInput
            ref={pupilRef}
            returnKeyType="next"
            onSubmitEditing={() => parentRef.current?.focus()}
            leftIcon
            iconName="person-outline"
            placeholder="Pupil name"
            onChangeText={(v) => update("pupilName", v)}
            value={form.pupilName}
          />
        </View>

        {/* PARENT SECTION */}
        <View className="rounded-lg">
          <Text className="text-lg px-2 font-semibold text-slate-400 mb-2">
            Parent / Guardian Info
          </Text>

          {/* PARENT NAME */}
          <View className="py-3">
            <CustomInput
              ref={parentRef}
              returnKeyType="next"
              onSubmitEditing={() => contactRef.current?.focus()}
              leftIcon
              iconName="person-outline"
              placeholder="Parent name"
              onChangeText={(v) => update("parentName", v)}
              value={form.parentName}
            />
          </View>

          {/* CONTACT */}
          <View className="py-3">
            <CustomInput
              ref={contactRef}
              returnKeyType="done"
              onSubmitEditing={handleUpdate}
              leftIcon
              iconName="call-outline"
              placeholder="Parent contact"
              onChangeText={(v) => update("parentContact", v)}
              value={form.parentContact}
            />
          </View>

          {/* BUTTON */}
          <PrimaryButton
            loading={loading}
            onPress={handleUpdate}
            text="Update Pupil"
          />
        </View>

      </View>
    </KeyboardAwareScrollView>
  );
};

/* OPTIMIZED RERENDER */
export default React.memo(PupilProfile, (prev, next) => {
  return (
    prev.item?.id === next.item?.id &&
    prev.item?.name === next.item?.name &&
    prev.item?.parent?.name === next.item?.parent?.name &&
    prev.item?.parent?.contact === next.item?.parent?.contact &&
    prev.item?.sex === next.item?.sex
  );
});
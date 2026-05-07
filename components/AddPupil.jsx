import React, { useState, useRef } from "react";
import { View, Text } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import IconButton from "./IconButton";
import PrimaryButton from "./PrimaryButton";
import CustomSheetInput from "./CustomSheetInput";
import usePupils from "@/stores/pupils";
import useAuth from "@/stores/auth";
import useToast from "@/stores/toast";
import useNetwork from "@/stores/network";
import CustomInput from "./CustomInput";
import { useBottomSheet } from "@/stores/bottomSheet";

const AddPupil = () => {
  const [pupil, setPupil] = useState({
    pupilName: "",
    sex: "male",
    parentName: "",
    parentContact: "",
  });
  const close = useBottomSheet((s) => s.close);
  const user = useAuth((s) => s.user);
  const { addPupil, loading } = usePupils();
  const showToast = useToast((s) => s.show);
  const isConnected = useNetwork((s) => s.isConnected);

  // ✅ INPUT REFS (like Auth screen)
  const nameRef = useRef(null);
  const parentNameRef = useRef(null);
  const parentContactRef = useRef(null);

  const handleChange = (key, value) =>
    setPupil((prev) => ({ ...prev, [key]: value }));

  const gender = [
    { name: "male", id: 0 },
    { name: "female", id: 1 },
  ];

  const submit = async () => {
    const { pupilName, sex } = pupil;

    if (!pupilName || !sex) {
      showToast("Please fill in required fields", "info");
      return;
    }

    if (!isConnected) {
      showToast("You are offline", "error");
      return;
    }
    close();
    await addPupil(user, pupil);
    // ✅ CLEAR INPUTS AFTER SUCCESS
    setPupil({
      pupilName: "",
      sex: "male",
      parentName: "",
      parentContact: "",
    });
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
      <View className="gap-4">
        {/* TITLE */}
        <Text className="text-xl text-center font-bold mb-4 text-orange-500">
          Add Pupil Info
        </Text>

        {/* PUPIL NAME */}
        <CustomInput
          ref={nameRef}
          returnKeyType="next"
          onSubmitEditing={() => parentNameRef.current?.focus()}
          leftIcon
          iconName="person-outline"
          placeholder="Enter pupil name"
          value={pupil.pupilName}
          onChangeText={(val) => handleChange("pupilName", val)}
        />

        {/* GENDER */}
        <View>
          <Text className="text-slate-500 mb-2">Sex:</Text>

          <View className="flex-row gap-4">
            {gender.map((g) => (
              <View key={g.id} className="items-center justify-center">
                <IconButton
                  action={() => handleChange("sex", g.name)}
                  iconName="body-outline"
                  colors={
                    g.name === pupil.sex
                      ? "bg-orange-500"
                      : "border border-slate-500"
                  }
                  color={g.name === pupil.sex ? "slate-100" : "slate-500"}
                />

                <Text
                  className={`${
                    g.name === pupil.sex ? "text-orange-500" : "text-slate-500"
                  } text-sm capitalize`}
                >
                  {g.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* PARENT NAME */}
        <CustomInput
          ref={parentNameRef}
          returnKeyType="next"
          onSubmitEditing={() => parentContactRef.current?.focus()}
          leftIcon
          iconName="person-outline"
          placeholder="Enter parent name"
          value={pupil.parentName}
          onChangeText={(val) => handleChange("parentName", val)}
        />

        {/* PARENT CONTACT */}
        <CustomInput
          ref={parentContactRef}
          returnKeyType="done"
          onSubmitEditing={submit}
          leftIcon
          iconName="call-outline"
          keyboardType="phone-pad"
          placeholder="Enter parent contact (optional)"
          value={pupil.parentContact}
          onChangeText={(val) => handleChange("parentContact", val)}
        />

        {/* BUTTON */}
        <PrimaryButton loading={loading} onPress={() => submit()} text="Add Pupil" />
      </View>
    </KeyboardAwareScrollView>
  );
};

export default AddPupil;

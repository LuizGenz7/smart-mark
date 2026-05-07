import React, { forwardRef, useMemo, useCallback } from "react";
import { Text, View } from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { useBottomSheet } from "@/stores/bottomSheet";
import useTheme from "@/stores/theme";

const CustomBottomSheet = forwardRef((props, ref) => {
  const snapPoints = useMemo(() => ["60%", "90%"], []);
  const content = useBottomSheet((s) => s.content);
  const isDark = useTheme((s) => s.isDark);

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    []
  );

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      enableOverDrag={false}
      keyboardBehavior="extend"   // 🔥 important fix
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={{
        backgroundColor: isDark ? "#0f172a" : "#f8fafc",
      }}
      handleIndicatorStyle={{ backgroundColor: "#9ca3af" }}
    >
      <BottomSheetScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 40,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {content ? (
          content
        ) : (
          <Text className="text-slate-500 text-center text-lg font-semibold">
            No Content
          </Text>
        )}
      </BottomSheetScrollView>
    </BottomSheet>
  );
});

export default CustomBottomSheet;
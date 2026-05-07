import useAnnouncements from "@/stores/announcements";
import useAuth from "@/stores/auth";
import { useBottomSheet } from "@/stores/bottomSheet";
import useTheme from "@/stores/theme";
import { getGreeting } from "@/utils/greetings";
import { useNavigation } from "@react-navigation/native";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import { Image, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AddPupil from "./AddPupil";
import IconButton from "./IconButton";

const AppBar = () => {
  const inset = useSafeAreaInsets();
  const navigation = useNavigation();
  const router = useRouter(); // 🔥 added
  const path = usePathname();
  const openSheet = useBottomSheet((s) => s.open);
  const isDark = useTheme((s) => s.isDark);
  const user = useAuth((s) => s.user);
  const isRead = useAnnouncements((s) => s.isRead);
  // 🔥 routes that should show back button
  const showDrawerBtn =
    path === "/" ||
    path === "/pupils" ||
    path === "/reports" ||
    path === "/profile";

  const handleNav = () => {
    if (!showDrawerBtn) {
      router.replace("/"); // always go home
    } else {
      navigation.openDrawer();
    }
  };

  return (
    <View
      className={`${
        isDark
          ? "bg-slate-950 shadow-slate-700"
          : "bg-slate-200 shadow-slate-50"
      }  px-4 flex-row items-center shadow-sm`}
      style={{
        paddingTop: inset.top,
        height: inset.top + (Platform.OS === "ios" ? 44 : 56),
      }}
    >
      <IconButton
        badge={!isRead && showDrawerBtn}
        iconName={!showDrawerBtn ? "arrow-back" : "menu"} // 🔥 changed only here
        action={handleNav}
      />

      {path === "/" ? (
        <View className="flex-1 mx-4 flex-row gap-2 items-center">
          <Image
            className="size-10 rounded-lg"
            source={require("../assets/images/profile.webp")}
          />
          <View className="">
            <Text className="text-slate-500 text-xs">{getGreeting()}</Text>
            <Text className="text-orange-500 -mt-1 text font-semibold">
              {user?.name || "Teacher"}
            </Text>
          </View>
        </View>
      ) : (
        <View className="flex-1 mx-4">
          <Text className="text-orange-500 uppercase text-xl font-bold">
            Smart Mark
          </Text>
          <Text className="text-slate-500 -mt-1 tracking-widest text-[7px]">
            Marking Made Better.
          </Text>
        </View>
      )}

      {(path === "/" || path === "/pupils") && (
        <IconButton
          iconName={"person-add-outline"}
          action={() => openSheet(<AddPupil />)}
        />
      )}
    </View>
  );
};

export default AppBar;

import { DrawerContentScrollView } from "@react-navigation/drawer";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import useAuth from "@/stores/auth";
import useTheme from "@/stores/theme";
import { getRoleLinks, roleLinks } from "@/utils/links";
import { pharsedEmail } from "@/utils/pharsedEmail";
import IconButton from "./IconButton";
import MessageBox from "./MessageBox";
import useCheckUpdate from "@/hooks/useUpdate";

export default function CustomDrawer(props) {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const [showUpdate, setShowUpdate] = useState(false);
  const { update, load } = useCheckUpdate();

  useEffect(() => {
    if (load || !update) return;

    if (update.isUpdateAvailable) {
      setShowUpdate(true);
    }
  }, [update, load]);

  const path = usePathname();
  const router = useRouter();

  // theme store
  const isDark = useTheme((s) => s.isDark);
  const useSystem = useTheme((s) => s.useSystem);
  const setTheme = useTheme((s) => s.setTheme);
  const setSystemTheme = useTheme((s) => s.setSystemTheme);

  const links = getRoleLinks(user?.role) || [];

  const themeOptions = [
    { id: 0, icon: "sunny-outline", type: "light" },
    { id: 1, icon: "moon-outline", type: "dark" },
    { id: 2, icon: "phone-portrait-outline", type: "system" },
  ];

  return (
    <DrawerContentScrollView {...props} className="flex-1">
      {/* ================= USER HEADER ================= */}
      <View
        className={`flex-row gap-2 items-center border-b ${
          isDark ? "border-slate-800" : "border-slate-300"
        } py-2`}
      >
        <View className="flex-row flex-1 items-center gap-2">
          <Image
            className="size-14 rounded-lg"
            source={require("../assets/images/profile.webp")}
          />

          <View>
            <Text
              className="text-orange-500 text-lg font-semibold -mb-1"
              numberOfLines={1}
            >
              {user?.name || "Guest"}
            </Text>

            <Text className="text-slate-500 text-xs">
              {pharsedEmail(user?.email || "")}
            </Text>

            <View className="flex-row items-center mt-1 gap-1">
              <View className="border-[0.5px] border-slate-500 py-[1px] rounded-full px-2">
                <Text className="text-[5px] text-slate-500">
                  {user?.schoolName || "No School"}
                </Text>
              </View>

              <View className="border-[0.5px] border-slate-500 py-[1px] rounded-full px-2">
                <Text className="text-[5px] text-slate-500">
                  {user?.classId || ""}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* ================= LINKS ================= */}
      <View className="mt-4 flex-1">
        {links.map((l, i) => {
          const active = path === l.route;

          return (
            <Pressable
              key={i}
              onPress={() => router.push(l.route)}
              className={`py-3 pl-1 flex-row gap-4 items-center rounded-lg ${
                isDark ? "active:bg-slate-900/20" : "active:bg-slate-300/20"
              }`}
            >
              <IconButton
                action={() => router.push(l.route)}
                iconSize={20}
                iconName={l.icon}
                color={active ? "slate-200" : "slate-500"}
                colors={
                  active
                    ? "bg-orange-500"
                    : isDark
                      ? "bg-slate-800"
                      : "bg-slate-300"
                }
                extraStyle="size-12 rounded-lg"
              />

              <Text
                className={`${
                  active ? "text-orange-500" : "text-slate-500"
                } text-lg font-medium`}
              >
                {l.label}
              </Text>
            </Pressable>
          );
        })}

        {/* ================= LOGOUT ================= */}
        <Pressable
          onPress={async () => await logout()}
          className={`py-3 pl-1 flex-row gap-4 items-center rounded-lg ${
            isDark ? "active:bg-slate-900/20" : "active:bg-slate-300/20"
          }`}
        >
          <IconButton
            iconSize={20}
            action={async () => await logout()}
            iconName={"log-out-outline"}
            extraStyle={`size-12 rounded-lg border ${
              isDark ? "border-slate-800" : "border-slate-300"
            }`}
            colors={isDark ? "" : "bg-slate-300"}
            color="red-500"
          />

          <Text className="text-red-500 text-lg font-medium">Logout</Text>
        </Pressable>
        {showUpdate && <MessageBox small />}
      </View>

      {/* ================= THEME ================= */}
      <View className="w-full py-2 items-start justify-center mt-14">
        <Text className="text-slate-500 ml-2 text-lg font-medium">Theme</Text>

        <View className="flex-row gap-2 py-1 rounded-lg">
          {themeOptions.map((t) => {
            const isActive =
              t.type === "system"
                ? useSystem
                : !useSystem && isDark === (t.type === "dark");

            return (
              <IconButton
                key={t.id}
                action={() => {
                  if (t.type === "system") {
                    setSystemTheme(true);
                  } else {
                    setSystemTheme(false);
                    setTheme(t.type === "dark");
                  }
                }}
                iconName={t.icon}
                color={isActive ? "slate-200" : "slate-500"}
                colors={
                  isActive
                    ? "bg-orange-500 active:bg-orange-400"
                    : isDark
                      ? "bg-slate-800 active:bg-slate-700"
                      : "bg-slate-300 active:bg-slate-400/60"
                }
              />
            );
          })}
        </View>
      </View>
    </DrawerContentScrollView>
  );
}

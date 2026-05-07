import { FlatList, Text, View, Linking, Pressable } from "react-native";
import { useMemo, useCallback, useState, useEffect } from "react";

import SearchBar from "@/components/SearchBar";
import SectionTitle from "@/components/SectionTitle";
import Empty from "@/components/Empty";

import useTheme from "@/stores/theme";
import useAnnouncements from "@/stores/announcements";
import { speakWithDelay } from "@/stores/speak";
import { Ionicons } from "@expo/vector-icons";

export default function Notifications() {
  const isDark = useTheme((s) => s.isDark);

  const announcements = useAnnouncements((s) => s.announcements);
  const readData = useAnnouncements((s) => s.readData);

  const [search, setSearch] = useState("");

  useEffect(() => {
    readData();
  }, []);

  /* ================= SORT ================= */
  const sortedAnnouncements = useMemo(() => {
    return [...(announcements || [])].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [announcements]);

  /* ================= FILTER ================= */
  const filteredNotifications = useMemo(() => {
    if (!search.trim()) return sortedAnnouncements;

    const q = search.toLowerCase();

    return sortedAnnouncements.filter((n) => {
      const title = n?.title?.toLowerCase() || "";
      const message = n?.message?.toLowerCase() || "";

      return title.includes(q) || message.includes(q);
    });
  }, [search, sortedAnnouncements]);

  /* ================= ACTION ================= */
  const openLink = async (url) => {
    if (!url) return;
    try {
      await Linking.openURL(url);
    } catch (e) {}
  };

  /* ================= RENDER ITEM ================= */
  const renderItem = useCallback(
    ({ item }) => {
      return (
        <View
          className={`p-4 rounded-xl mb-3 ${
            isDark ? "bg-slate-900" : "bg-slate-100"
          } ${item?.critical ? "border border-orange-500" : ""}`}
        >
          <Pressable
            onPress={() => speakWithDelay(item?.title, item?.message)}
            className={`${
              isDark
                ? "bg-slate-800 active:bg-slate-700"
                : "bg-slate-300 active:bg-slate-200"
            } size-10 items-center justify-center rounded-lg absolute right-2 top-2`}
          >
            <Ionicons name="megaphone" size={13} color="#64748b" />
          </Pressable>

          <Text
            className={`text-base font-semibold ${
              isDark ? "text-slate-100" : "text-slate-900"
            }`}
          >
            {item?.title}
          </Text>

          <Text
            className={`text-sm mt-1 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {item?.message}
          </Text>

          <Text
            className={`text-xs mt-2 text-slate-500`}
          >
            {item?.date}
          </Text>

          {!!item?.actionUrl && !!item?.actionLabel && (
            <Pressable
              onPress={() => openLink(item.actionUrl)}
              className="mt-4 px-4 py-2 rounded-lg bg-orange-500 active:bg-orange-400 items-center"
            >
              <Text className="text-white font-semibold">
                {item.actionLabel}
              </Text>
            </Pressable>
          )}
        </View>
      );
    },
    [isDark]
  );

  /* ================= KEY ================= */
  const keyExtractor = useCallback((item, i) => i, []);

  /* ================= UI ================= */
  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <FlatList
        data={filteredNotifications}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        ListHeaderComponent={
          <View className="w-full mt-4 mb-4 items-center">
            <SectionTitle label="Notifications" className="mb-4" />

            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search notifications..."
            />

            <Text
              className={`${
                isDark ? "text-slate-500" : "text-slate-900"
              } text-sm mt-4 mb-2 px-4 text-center`}
            >
              {filteredNotifications.length} notification(s)
            </Text>
          </View>
        }
        ListEmptyComponent={<Empty main="No Notifications" sub="" />}
      />
    </View>
  );
}
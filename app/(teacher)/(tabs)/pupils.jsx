import { FlatList, View, Text } from "react-native";

import SearchBar from "@/components/SearchBar";
import SectionTitle from "@/components/SectionTitle";
import Empty from "@/components/Empty";
import PupilCard from "@/components/PupilCard";

import useTheme from "@/stores/theme";
import usePupils from "@/stores/pupils";

import { useState, useMemo, useCallback } from "react";
import { PupilCardShimmer } from "@/components/Shimmer";

export default function Pupils() {
  const isDark = useTheme((s) => s.isDark);
  const pupils = usePupils((s) => s.pupils) || [];
  const loadinPupils = usePupils((s) => s.loading);

  const [search, setSearch] = useState("");

  /* ================= SEARCH FILTER ================= */
  const filteredPupils = useMemo(() => {
    const result = !search.trim()
      ? pupils
      : pupils.filter((p) =>
          p?.name?.toLowerCase().includes(search.toLowerCase()),
        );

    return Array.from(new Map(result.map((p) => [p.id, p])).values()).sort(
      (a, b) => a?.name.localeCompare(b?.name),
    );
  }, [search, pupils]);

  /* ================= STATS ================= */
  const { total, males, females } = useMemo(() => {
    const totalCount = filteredPupils.length;

    const maleCount = filteredPupils.filter(
      (p) => p.sex?.toLowerCase() === "male",
    ).length;

    const femaleCount = filteredPupils.filter(
      (p) => p.sex?.toLowerCase() === "female",
    ).length;

    return {
      total: totalCount,
      males: maleCount,
      females: femaleCount,
    };
  }, [filteredPupils]);

  const renderItem = useCallback(
    ({ item }) => {
      return loadinPupils ? <PupilCardShimmer /> : <PupilCard item={item} />;
    },
    [loadinPupils],
  );

  const keyExtractor = useCallback(
    (item) => (loadinPupils ? String(item) : String(item.id)),
    [loadinPupils],
  );

  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <FlatList
        data={loadinPupils ? [1, 2, 3] : filteredPupils}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        /* ================= HEADER ================= */
        ListHeaderComponent={
          <View className="w-full mt-4 mb-4 items-center">
            <SectionTitle label="Pupil Management" className="mb-4" />

            {/* SEARCH */}
            <View className="w-full">
              <SearchBar
                value={search}
                onChangeText={setSearch}
                placeholder="Search pupil..."
              />
            </View>

            {/* STATS */}
            <Text
              className={`${
                isDark ? "text-slate-500" : "text-slate-500"
              } text-sm mt-4 mb-2 px-4 text-center`}
            >
              {total} pupil(s) • {males} males • {females} females
            </Text>
          </View>
        }
        /* ================= LIST ITEM ================= */
        renderItem={renderItem}
        /* ================= EMPTY ================= */
        ListEmptyComponent={
          <Empty main="No pupils" sub="Press the top right button to add." />
        }
      />
    </View>
  );
}

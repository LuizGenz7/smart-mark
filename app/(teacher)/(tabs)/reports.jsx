import { SectionList, Text, View } from "react-native";

import SearchBar from "@/components/SearchBar";
import SectionTitle from "@/components/SectionTitle";

import useTheme from "@/stores/theme";
import usePupils from "@/stores/pupils";
import useTerm from "@/stores/term";
import useAttendanceStore from "@/stores/attendance";
import { buildWeeklySections } from "@/stores/buildWeeklyData";
import ReportCard from "@/components/ReportCard";
import Empty from "@/components/Empty";

import { useMemo, useState } from "react";

export default function Reports() {
  const isDark = useTheme((s) => s?.isDark);
  const pupils = usePupils((s) => s?.pupils ?? []);
  const term = useTerm((s) => s?.activeTerm ?? null);
  const monthData = useAttendanceStore((s) => s?.monthData);

  const [search, setSearch] = useState("");

  /* ================= FILTER + CLEAN SECTIONS ================= */
  const sections = useMemo(() => {
    if (!term?.begin || !term?.end) return [];

    const raw =
      buildWeeklySections(
        monthData ?? [],
        term.begin,
        term.end,
        pupils ?? [],
      ) ?? [];

    const q = search?.trim()?.toLowerCase() ?? "";

    // 🔥 build lookup once (fast)
    const pupilMap = {};
    for (const p of pupils ?? []) {
      pupilMap[p.id] = p;
    }

    // ✅ no search → just return valid sections
    if (!q) {
      return raw.filter((s) => (s?.data ?? []).length > 0);
    }

    return raw
      .map((section) => {
        const weekMatch = section?.title?.toLowerCase()?.includes(q);

        const filteredData = (section?.data ?? []).filter((item) => {
          const pupilName = pupilMap[item?.pupilId]?.name?.toLowerCase() ?? "";

          return pupilName.includes(q);
        });

        return {
          ...section,
          // ✅ if week matches → keep all pupils
          // ✅ else → only matched pupils
          data: weekMatch ? section.data : filteredData,
        };
      })
      .filter((section) => (section?.data ?? []).length > 0);
  }, [search, monthData, term, pupils]);
  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <SectionList
        sections={sections ?? []}
        keyExtractor={(item) => String(item?.id ?? Math.random())}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        /* ================= HEADER ================= */
        ListHeaderComponent={
          <View className="w-full items-center justify-center mt-4">
            <SectionTitle
              label="Monthly Reports"
              className="text-center mb-4"
            />

            <SearchBar
              value={search ?? ""}
              onChangeText={setSearch}
              placeholder="Search by pupil or week..."
            />
          </View>
        }
        /* ================= WEEK TITLE ================= */
        renderSectionHeader={({ section }) => (
          <Text className="text-center text-slate-500 text-sm mt-4 mb-2">
            {section?.title ?? ""}
          </Text>
        )}
        /* ================= CARD ================= */
        renderItem={({ item }) => (
          <ReportCard item={item ?? {}} pupils={pupils ?? []} />
        )}
        /* ================= EMPTY STATE ================= */
        ListEmptyComponent={
          <Empty
            main={
              term?.begin && term?.end
                ? "No matching reports"
                : "No active term"
            }
            sub={
              term || (term?.begin && term?.end)
                ? "Try searching by pupil or week"
                : "Please contact the school admin to create a term to view reports"
            }
          />
        }
      />
    </View>
  );
}

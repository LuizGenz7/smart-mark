import { FlatList, Text, View } from "react-native";
import { Redirect } from "expo-router";
import { useMemo, useCallback, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

/* ================= COMPONENTS ================= */
import AttendanceCard from "@/components/AttendanceCard";
import Empty from "@/components/Empty";
import Weekend from "@/components/Weekend";
import WelcomePopup from "@/components/Welcome";
import Term from "@/components/Term";

/* ================= STORES ================= */
import useTheme from "@/stores/theme";
import useAuth from "@/stores/auth";
import usePupils from "@/stores/pupils";
import useNetwork from "@/stores/network";
import useMarking from "@/stores/marking";
import useTerm from "@/stores/term";
import useAccessStore from "@/stores/checkAccess";
import useNotificationStore from "@/stores/notifications";
import useAttendanceStore from "@/stores/attendance";

/* ================= UTILS ================= */
import { getToday } from "@/utils/getToday";
import { compareDates } from "@/utils/dateDifference";
import { speak } from "@/stores/speak";
import PrimaryButton from "@/components/PrimaryButton";
import SearchBar from "@/components/SearchBar";
import SectionTitle from "@/components/SectionTitle";
import MessageBox from "@/components/MessageBox";
import useCheckUpdate from "@/hooks/useUpdate";
import {
  checkIsSyncToday,
  checkPartialSyncToday,
  clearPartialSyncToday,
  setIsSyncToday,
} from "@/utils/syncToday";
import AttendanceCardShimmer from "@/components/Shimmer";

export default function Index() {
  const [showUpdate, setShowUpdate] = useState(false);
  const [syncData, setSync] = useState(false);
  const [partialSync, setPartialSync] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isBatchRendering, setIsBatchRendering] = useState(false);
  const isDark = useTheme((s) => s.isDark);
  const pupils = usePupils((s) => s.pupils || []);
  const loadinPupils = usePupils((s) => s.loading);
  const today = useAttendanceStore((s) => s.todayData);
  const { update, load } = useCheckUpdate();
  const submit = useMarking((s) => s.submit);
  const markPresent = useMarking((s) => s.markAllPresent);
  const mark = useMarking((s) => s.mark);
  const isSyncAll = useMarking((s) => s.isAllSync);
  const isPartialSync = useMarking((s) => s.isPartialSync);
  const markHoliday = useMarking((s) => s.markAllHoliday);
  const loading = useMarking((s) => s.loading);
  const localMap = useMarking((s) => s.localMap || {});
  const isConnected = useNetwork((s) => s.isConnected);
  const user = useAuth((s) => s.user);
  const term = useTerm((s) => s.activeTerm);
  const { isOverdue, isDeactivated } = useAccessStore();
  const [showWelcome, setShowWelcome] = useState(false);
  const [search, setSearch] = useState("");
  const partialToday = useAttendanceStore((s) => s.partialToday);

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      const checkPartialSync = (await checkPartialSyncToday(user)) ?? false;
      if (!isMounted) return;

      if (checkPartialSync) {
        setPartialSync(true);
      } else {
        setPartialSync(false);
        setIsSyncToday(false, user);
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, [partialSync, user]);

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      const sync = (await checkIsSyncToday(user)) ?? false;
      if (!isMounted) return;

      if (sync) {
        setSync(true);
      } else {
        setSync(false);
        setIsSyncToday(false, user);
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, [today?.data, pupils.length, isSyncAll, isPartialSync, user]);

  useEffect(() => {
    if (load) return;

    const checkUpdate = () => {
      if (update?.isUpdateAvailable) {
        setShowUpdate(true);
      }
    };

    // run immediately once
    checkUpdate();

    // then every hour
    const interval = setInterval(
      () => {
        checkUpdate();
      },
      60 * 60 * 1000,
    ); // 1 hour

    return () => clearInterval(interval);
  }, [update, load]);

  const handleScrollEnd = () => {
    setIsScrolling(false);

    // small delay to let batch finish rendering
    setTimeout(() => {
      setIsBatchRendering(false);
    }, 150);
  };

  /* ================= INIT ================= */
  useEffect(() => {
    (async () => {
      const seen = await AsyncStorage.getItem("smartmark_welcome_seen");
      if (!seen) setShowWelcome(true);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const ok = await useNotificationStore.getState().init();
      if (!ok) return;

      await useNotificationStore
        .getState()
        .scheduleDailyReminder(user?.name || "Teacher");
    })();
  }, [user?.name]);

  /* ================= FLAGS ================= */
  const isWeekendToday = useMemo(() => {
    const day = new Date().getDay();
    return day === 0 || day === 6;
  }, []);

  const isInvalid = !term?.activeTerm || !term?.begin || !term?.end;

  const isFutureTerm = useMemo(() => {
    if (!term?.begin) return false;
    return compareDates(getToday(), term.begin);
  }, [term?.begin]);

  const isEndTerm = useMemo(() => {
    if (!term?.end) return false;
    return compareDates(term.end, getToday());
  }, [term?.end]);

  /* ================= TODAY MAP ================= */
  const todayMap = useMemo(() => {
    const map = {};
    const data = today?.data;
    if (!data?.length) return map;

    for (let i = 0; i < data.length; i++) {
      const r = data[i];
      map[r.id] = r;
    }

    return map;
  }, [today?.data]);

  /* ================= FILTER ================= */
  const filteredPupils = useMemo(() => {
    const lower = search.trim().toLowerCase();

    const list = lower
      ? pupils.filter((p) => p?.name?.toLowerCase().includes(lower))
      : pupils;

    const map = new Map();
    for (const p of list) {
      if (!map.has(p.id)) map.set(p.id, p);
    }

    return Array.from(map.values()).sort((a, b) =>
      (a?.name || "").localeCompare(b?.name || ""),
    );
  }, [pupils, search]);

  /* ================= STATS ================= */
  const total = pupils.length;

  const present = useMemo(() => {
    let count = 0;

    for (let i = 0; i < pupils.length; i++) {
      const p = pupils[i];
      if (todayMap[p.id]?.status === "present") count++;
    }

    return count;
  }, [pupils, todayMap]);

  const percent = total === 0 ? 0 : Math.round((present / total) * 100);
  /* ================= FLATLIST OPTIMIZED ================= */
  const listData = useMemo(() => filteredPupils, [filteredPupils]);

  const renderItem = useCallback(
    ({ item }) => {
      const record = todayMap[item.id] ?? localMap[item.id] ?? null;
      return loadinPupils ? (
        <AttendanceCardShimmer />
      ) : (
        <AttendanceCard
          item={item}
          mark={mark}
          record={record}
          isDark={isDark}
        />
      );
    },
    [todayMap, localMap, loadinPupils, mark, isDark],
  );

  const keyExtractor = useCallback(
    (item) => (loadinPupils ? String(item) : String(item.id)),
    [loadinPupils],
  );

  const getItemLayout = useCallback(
    (_, index) => ({
      length: 80,
      offset: 80 * index,
      index,
    }),
    [],
  );

  /* ================= GUARDS ================= */
  if (isOverdue || isDeactivated)
    return <Redirect href="/(teacher)/noaccess" />;

  if (update?.isForceUpdate) {
    return <Redirect href="/update-required" />;
  }
  if (isInvalid || isFutureTerm || isEndTerm) {
    return (
      <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
        <Term />
      </View>
    );
  }

  if (isWeekendToday) {
    return (
      <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
        <Weekend />
      </View>
    );
  }
  /* ================= UI ================= */
  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <WelcomePopup
        visible={showWelcome}
        onClose={async () => {
          await AsyncStorage.setItem("smartmark_welcome_seen", "true");
          setShowWelcome(false);
          speak(
            `Welcome to SmartMark, ${user?.name || "Teacher"}. Your smart school management system is ready.`,
          );
        }}
      />

      {showUpdate && !update?.isForceUpdate && (
        <MessageBox
          title="Update Available"
          message={update.message}
          url={update.updateUrl}
          force={false}
          onLater={() => setShowUpdate(false)}
        />
      )}
      <FlatList
        data={loadinPupils ? [1, 2, 3] : listData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        initialNumToRender={15}
        maxToRenderPerBatch={10}
        windowSize={8}
        onMomentumScrollEnd={handleScrollEnd}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 200 }}
        ListHeaderComponent={
          <View className="w-full mt-4 mb-4 items-center">
            <SectionTitle className="mb-4" label="Today's Attendance" />
            <SearchBar value={search} onChangeText={setSearch} />
            <Text className="text-slate-500 text-sm mt-4 text-center">
              {filteredPupils.length} pupil(s) found {partialToday ? 'yes' : 'no'}
            </Text>
          </View>
        }
        ListFooterComponent={() => {
          return (
            <>
              {(isScrolling || isBatchRendering) && <AttendanceCardShimmer />}

              {filteredPupils.length > 0 && (
                <View className="mt-4 gap-2">
                  <Text className="text-slate-500 text-sm text-center">
                    {percent}% Present ({present} of {total})
                  </Text>

                  {!partialToday && (
                    <View className="flex-row gap-2">
                      <PrimaryButton
                        onPress={markPresent}
                        text="Present All"
                        bgColor="bg-green-500"
                        activeColor="bg-green-400"
                        addStyle="flex-1"
                      />
                      <PrimaryButton
                        onPress={() => markHoliday(user)}
                        text="Holiday"
                        bgColor="bg-blue-500"
                        activeColor="bg-blue-400"
                        addStyle="flex-1"
                      />
                    </View>
                  )}

                  {!syncData && (
                    <PrimaryButton
                      loading={loading}
                      text="Submit Data"
                      onPress={() => submit(user, isConnected)}
                    />
                  )}
                </View>
              )}
            </>
          );
        }}
        ListEmptyComponent={<Empty />}
      />
    </View>
  );
}

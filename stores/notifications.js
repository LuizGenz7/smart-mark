import { create } from "zustand";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

/* ================= MESSAGES ================= */
const attendanceMessages = (teacherName) => [
  `Time to take attendance, ${teacherName}`,
  `Attendance check is due now, ${teacherName}`,
  `Please mark today’s class attendance, ${teacherName}`,
  `Don’t forget to submit attendance, ${teacherName}`,
  `Class register needs your update, ${teacherName}`,
  `It is time for attendance, ${teacherName}`,
  `Kind reminder to take attendance, ${teacherName}`,
  `Ensure all students are marked, ${teacherName}`,
  `Attendance window is open, ${teacherName}`,
  `Daily attendance is required, ${teacherName}`,
  `Please finalize today’s attendance, ${teacherName}`,
  `Mark attendance before closing, ${teacherName}`,
  `Attendance report is pending, ${teacherName}`,
  `Good morning, please log attendance, ${teacherName}`,
  `Update class attendance now, ${teacherName}`,
  `Quick check: attendance completed, ${teacherName}`,
  `Confirm class attendance status, ${teacherName}`,
  `Submit attendance for today’s lesson, ${teacherName}`,
  `Complete attendance entry now, ${teacherName}`,
  `Final reminder to submit attendance, ${teacherName}`,
];

const getRandomMessage = (name) =>
  attendanceMessages(name)[Math.floor(Math.random() * attendanceMessages(name).length)];

/* ================= STORE ================= */
const useNotificationStore = create((set, get) => ({
  reminders: [],
  initialized: false,

  /* ================= INIT ================= */
  init: async () => {
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") return false;

    // 🔥 ANDROID CHANNEL (required for sound)
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("attendance", {
        name: "Attendance",
        importance: Notifications.AndroidImportance.MAX,
        sound: "default",
        vibrationPattern: [0, 250, 250, 250],
        enableVibrate: true,
      });
    }

    set({ initialized: true });
    return true;
  },

  /* ================= AUTO DAILY 9:20 ================= */
  scheduleDailyReminder: async (teacherName) => {
    const day = new Date().getDay();

    if (day === 0 || day === 6) return;

    if (!get().initialized) {
      const ok = await get().init();
      if (!ok) return;
    }

    const message = getRandomMessage(teacherName);

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Attendance Reminder",
        body: message,
        sound: "default",
        channelId: "attendance", // 🔥 IMPORTANT (Android fix)
      },

      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 7,
        minute: 1,
      },
    });

    set((state) => ({
      reminders: [...state.reminders, { id, message }],
    }));

    return id;
  },

  /* ================= CLEAR ================= */
  clearAll: async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    set({ reminders: [] });
  },
}));

export default useNotificationStore;
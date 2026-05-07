import AsyncStorage from "@react-native-async-storage/async-storage";
import { getToday } from "./getToday";

/* ================= KEY ================= */

const getKey = (user = {}) => {
  const key = `isSync_${getToday()}_${user?.schoolId}_${user?.classId}`;
  return key;
};
const getPartialKey = (user = {}) => {
  const key = `isSyncPartial_${getToday()}_${user?.schoolId}_${user?.classId}`;
  return key;
};

/* ================= SET SYNC ================= */
export const setIsSyncToday = async (value = true, user) => {
  try {
    const key = getKey(user);
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
};

/* ================= CHECK SYNC ================= */
export const checkIsSyncToday = async (user) => {
  try {
    const key = getKey(user);
    const value = await AsyncStorage.getItem(key);

    if (value === null) return false;

    return JSON.parse(value);
  } catch (error) {
    return false;
  }
};

/* ================= RESET TODAY SYNC ================= */
export const clearIsSyncToday = async (user) => {
  try {
    const key = getKey(user);
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
};

export const setPartialSyncToday = async (value = true, user) => {
  try {
    const key = getPartialKey(user);
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
};

/* ================= CHECK SYNC ================= */
export const checkPartialSyncToday = async (user) => {
  try {
    const key = getPartialKey(user);
    const value = await AsyncStorage.getItem(key)

    if (value === null) return false;

    return JSON.parse(value);
  } catch (error) {
    return false;
  }
};

/* ================= RESET TODAY SYNC ================= */
export const clearPartialSyncToday = async (user) => {
  try {
    const key = getPartialKey(user);
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
};
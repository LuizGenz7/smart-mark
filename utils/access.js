import { doc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { compareDates } from "./dateDifference";
import { db } from "@/services/firebase";

export const checkAccess = async (profile) => {
  try {
    if (!profile?.schoolId) return null;

    const globalRef = doc(db, "schools", profile.schoolId);
    const snap = await getDoc(globalRef);

    if (!snap.exists()) throw new Error("School not found");

    const data = snap.data();

    // ✅ store in AsyncStorage (Expo-safe)
    await AsyncStorage.setItem(
      "isDeactivated",
      String(data.isDeactivated)
    );

    // ✅ format today date (dd-mm-yyyy)
    const today = new Date()
      .toISOString()
      .split("T")[0]
      .split("-")
      .join("-");


     

    // assuming paymentDue already in dd-mm-yyyy
    const dueDate = data.paymentDue;

    
    const overdue = compareDates(dueDate, today);

    return overdue;
  } catch (error) {
    return null;
  }
};
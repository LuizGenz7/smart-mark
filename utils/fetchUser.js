import { db } from "@/services/firebase";
import { doc, getDoc } from "firebase/firestore";

export const fetchUser = async (userId) => {
    const userRef = doc(db, "users", userId);
    const preferred = (await getDoc(userRef)).data();
    return preferred;
}


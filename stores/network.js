import { create } from "zustand";
import NetInfo from "@react-native-community/netinfo";

const useNetwork = create((set, get) => ({
  isConnected: false,
  isInternetReachable: false,
  type: null,
  isReady: false,

  unsubscribe: null,

  // 🔥 Start listening
  startNetworkListener: () => {
    const timeoutId = setTimeout(() => {
      // ⛔ If not confirmed in 10s → mark offline
      const state = get();

      if (!state.isConnected) {
        set({
          isConnected: false,
          isInternetReachable: false,
          isReady: true,
        });
      }
    }, 10000);

    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected =
        state.isConnected && state.isInternetReachable !== false;

      set({
        isConnected: connected,
        isInternetReachable: state.isInternetReachable,
        type: state.type,
        isReady: true,
      });

      // ✅ If connection is confirmed early, clear timeout
      if (connected) {
        clearTimeout(timeoutId);
      }
    });

    set({ unsubscribe });
  },

  // 🔥 Stop listener
  stopNetworkListener: () => {
    const unsub = get().unsubscribe;
    if (unsub) unsub();
    set({ unsubscribe: null });
  },

  // 🔥 Manual check (returns boolean instantly)
  checkConnection: async () => {
    return new Promise((resolve) => {
      let resolved = false;

      const timeout = setTimeout(() => {
        if (!resolved) {
          resolved = true;
          resolve(false);
        }
      }, 10000);

      const unsubscribe = NetInfo.addEventListener((state) => {
        const connected =
          state.isConnected && state.isInternetReachable !== false;

        if (!resolved) {
          resolved = true;
          clearTimeout(timeout);
          unsubscribe();
          resolve(!!connected);
        }
      });
    });
  },
}));

export default useNetwork;
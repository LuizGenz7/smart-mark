import { create } from "zustand";

const useToast = create((set) => ({
  visible: false,
  message: "",
  type: "success", // success | error | info

  show: (message, type = "success") => {
    set({
      visible: true,
      message,
      type,
    });

    // auto hide
    setTimeout(() => {
      set({ visible: false, message: "" });
    }, 2000);
  },

  hide: () => set({ visible: false, message: "" }),
}));

export default useToast;
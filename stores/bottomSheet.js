// stores/bottomSheet.js

import { create } from "zustand";

export const useBottomSheet = create((set) => ({
  sheetRef: null,
  content: null, // dynamic children

  setSheetRef: (ref) => set({ sheetRef: ref }),
  setContent: (children) => set({ content: children }),

  open: (children) => {

    set((state) => { 
    
      if (children) state.content = children;
      state.sheetRef?.expand();
      return {};
    })
  },

  close: () =>
    set((state) => {
      state.sheetRef?.close();
      return {};
    }),
}));
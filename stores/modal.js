import { create } from "zustand";

const useModal = create((set) => ({
  isOpen: false,
  content: '', // store modal content
  action: () => {},

  openModal: (content, action) => set({ isOpen: true, content, action }), // pass content when opening
  closeModal: () => set({ isOpen: false, content: null, action: () => {}, }), // reset content when closing
}));

export default useModal;
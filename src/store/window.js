import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";
import { create } from "zustand";

export const useWindowStore = create((set) => ({
  window: WINDOW_CONFIG,
  nextZIndex: INITIAL_Z_INDEX + 1,

  openWindow: (windowKey, data = null) =>
    set((state) => {
      const current = state.window[windowKey];
      return {
        window: {
          ...state.window,
          [windowKey]: {
            ...current,
            isOpen: true,
            zIndex: state.nextZIndex,
            data: data ?? current?.data ?? null,
          },
        },
        nextZIndex: state.nextZIndex + 1,
      };
    }),

  closeWindow: (windowKey) =>
    set((state) => {
      const current = state.window[windowKey];
      return {
        window: {
          ...state.window,
          [windowKey]: {
            ...current,
            isOpen: false,
            zIndex: INITIAL_Z_INDEX,
            data: null,
          },
        },
      };
    }),

  focusWindow: (windowKey) =>
    set((state) => {
      const current = state.window[windowKey];
      return {
        window: {
          ...state.window,
          [windowKey]: {
            ...current,
            zIndex: state.nextZIndex,
          },
        },
        nextZIndex: state.nextZIndex + 1,
      };
    }),
}));

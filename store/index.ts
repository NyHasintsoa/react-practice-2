import { create } from "zustand";
import { combine } from "zustand/middleware";
import type { UserInfo } from "@/types";

export const useAccountStore = create(
  combine(
    {
      account: undefined as undefined | null | UserInfo,
    },
    (set) => ({
      setAccount: (account: UserInfo | null) => set({ account }),
    }),
  ),
);

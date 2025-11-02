import { ConfirmContext } from "@/contexts/confirm-context";
import type { Params } from "@/types";
import { useCallback, useContext } from "react";

function useConfirm() {
  const { confirmRef } = useContext(ConfirmContext);

  return {
    confirm: useCallback(
      (p: Params) => {
        return confirmRef.current(p);
      },
      [confirmRef],
    ),
  };
}

export default useConfirm;

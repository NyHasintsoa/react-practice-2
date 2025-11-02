import { ConfirmDialog } from "@/components/confirm";
import type { Params } from "@/types";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const defaultFunction = (p?: Params) => Promise.resolve(true);

const defaultValue = {
  confirmRef: {
    current: defaultFunction,
  },
};

export const ConfirmContext = createContext(defaultValue);

export function ConfirmContextProvider({ children }: PropsWithChildren) {
  const confirmRef = useRef(defaultFunction);

  return (
    <ConfirmContext value={{ confirmRef }}>
      <ConfirmDialogWithContext />
      {children}
    </ConfirmContext>
  );
}

function ConfirmDialogWithContext() {
  const [open, setOpen] = useState<boolean>(false);
  const [props, setProps] = useState<undefined | Params>();
  const { confirmRef } = useContext(ConfirmContext);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const resolveRef = useRef((v: boolean) => {});

  confirmRef.current = (props) =>
    new Promise((resolve) => {
      setProps(props);
      setOpen(true);
      resolveRef.current = resolve;
    });

  return (
    <ConfirmDialog
      onConfirm={() => {
        resolveRef.current(true);
        setOpen(false);
      }}
      onCancel={() => {
        resolveRef.current(false);
        setOpen(false);
      }}
      open={open}
      {...props}
    />
  );
}

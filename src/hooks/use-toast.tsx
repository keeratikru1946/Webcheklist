import React, { createContext, useContext, useState, ReactNode } from "react";

type ToastType = "success" | "error" | "info";

type ToastState = {
  open: boolean;
  type: ToastType;
  title: string;
  message?: string;
};

type ToastContextValue = ToastState & {
  showToast: (opts: { type?: ToastType; title: string; message?: string }) => void;
  closeToast: () => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState>({
    open: false,
    type: "info",
    title: "",
    message: "",
  });

  const showToast = ({ type = "info", title, message }: any) => {
    setToast({ open: true, type, title, message });
    setTimeout(() => setToast((t) => ({ ...t, open: false })), 2500);
  };

  const closeToast = () => setToast((t) => ({ ...t, open: false }));

  return (
    <ToastContext.Provider value={{ ...toast, showToast, closeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast ต้องอยู่ใน ToastProvider");
  return ctx;
}
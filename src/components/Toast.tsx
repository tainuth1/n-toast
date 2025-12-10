import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import { cn } from "../libs/utils";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastProps {
  toast: Toast;
  onClose: (id: string) => void;
  position: ToastPosition;
}

export type ToastPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center";

const toastConfig: Record<
  ToastType,
  { emoji: React.ReactNode; bgColor: string; textColor: string }
> = {
  success: {
    emoji: <CheckCircle className="size-5" />,
    bgColor: "bg-green-50 border-green-200",
    textColor: "text-green-800",
  },
  error: {
    emoji: <X className="size-5" />,
    bgColor: "bg-red-50 border-red-200",
    textColor: "text-red-800",
  },
  warning: {
    emoji: <AlertTriangle className="size-5" />,
    bgColor: "bg-amber-50 border-amber-200",
    textColor: "text-amber-800",
  },
  info: {
    emoji: <Info className="size-5" />,
    bgColor: "bg-blue-50 border-blue-200",
    textColor: "text-blue-800",
  },
};

// Get animation values based on position
const getAnimationValues = (position: ToastPosition) => {
  const isTop = position.startsWith("top");

  if (isTop) {
    return {
      initial: { opacity: 0, y: -50, scale: 0.95 },
      exit: { opacity: 0, y: -20, scale: 0.95 },
    };
  } else {
    return {
      initial: { opacity: 0, y: 50, scale: 0.95 },
      exit: { opacity: 0, y: 20, scale: 0.95 },
    };
  }
};

export function ToastItem({ toast, onClose, position }: ToastProps) {
  const config = toastConfig[toast.type];
  const duration = toast.duration ?? 4000;
  const animationValues = getAnimationValues(position);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [toast.id, duration, onClose]);

  return (
    <motion.div
      initial={animationValues.initial}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={animationValues.exit}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-md border shadow-lg min-w-[300px] max-w-[500px]",
        config.bgColor
      )}
    >
      <span className="text-xl shrink-0">{config.emoji}</span>
      <p className={cn("flex-1 text-sm font-medium", config.textColor)}>
        {toast.message}
      </p>
      <button
        onClick={() => onClose(toast.id)}
        className={cn(
          "shrink-0 p-1 rounded-md hover:bg-black/10 transition-colors",
          config.textColor
        )}
        aria-label="Close toast"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onClose: (id: string) => void;
  position?: ToastPosition;
}

// Get CSS classes based on position
const getPositionClasses = (position: ToastPosition): string => {
  const baseClasses = "fixed z-50 pointer-events-none";

  switch (position) {
    case "top-right":
      return `${baseClasses} top-6 right-6`;
    case "top-left":
      return `${baseClasses} top-6 left-6`;
    case "top-center":
      return `${baseClasses} top-6 left-1/2 -translate-x-1/2`;
    case "bottom-right":
      return `${baseClasses} bottom-6 right-6`;
    case "bottom-left":
      return `${baseClasses} bottom-6 left-6`;
    case "bottom-center":
      return `${baseClasses} bottom-6 left-1/2 -translate-x-1/2`;
    default:
      return `${baseClasses} top-6 right-6`;
  }
};

export function ToastContainer({
  toasts,
  onClose,
  position = "top-right",
}: ToastContainerProps) {
  const positionClasses = getPositionClasses(position);
  const isCenter = position.includes("center");
  const isLeft = position.includes("left");

  return (
    <div className={positionClasses}>
      <div
        className={cn(
          "flex flex-col gap-2 pointer-events-auto",
          isCenter ? "items-center" : isLeft ? "items-start" : "items-end"
        )}
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onClose={onClose}
              position={position}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

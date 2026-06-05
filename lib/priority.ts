import type { Priority } from "@/types/task";

export const PRIORITY_ORDER: Record<Priority, number> = {
  P1: 0,
  P2: 1,
  P3: 2,
  P4: 3,
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  P1: "Critical",
  P2: "Important",
  P3: "Normal",
  P4: "Low",
};

export const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: "P1", label: "P1 — Critical" },
  { value: "P2", label: "P2 — Important" },
  { value: "P3", label: "P3 — Normal" },
  { value: "P4", label: "P4 — Low" },
];

export const PRIORITY_BADGE_STYLES: Record<Priority, string> = {
  P1: "bg-red-100 text-red-700 ring-red-200",
  P2: "bg-orange-100 text-orange-700 ring-orange-200",
  P3: "bg-yellow-100 text-yellow-800 ring-yellow-200",
  P4: "bg-sky-100 text-sky-700 ring-sky-200",
};

export const PRIORITY_INDICATOR_STYLES: Record<Priority, string> = {
  P1: "bg-red-500",
  P2: "bg-orange-500",
  P3: "bg-yellow-400",
  P4: "bg-sky-400",
};

export const PRIORITY_BORDER_STYLES: Record<Priority, string> = {
  P1: "border-l-red-500",
  P2: "border-l-orange-500",
  P3: "border-l-yellow-400",
  P4: "border-l-sky-400",
};

export const PRIORITY_CARD_STYLES: Record<Priority, string> = {
  P1: "border-red-200/80 bg-gradient-to-br from-red-50 via-white to-rose-50/40",
  P2: "border-orange-200/80 bg-gradient-to-br from-orange-50 via-white to-amber-50/40",
  P3: "border-yellow-200/80 bg-gradient-to-br from-yellow-50 via-white to-amber-50/30",
  P4: "border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-blue-50/30",
};

export const PRIORITY_ACCENT_STYLES: Record<Priority, string> = {
  P1: "text-red-600",
  P2: "text-orange-600",
  P3: "text-yellow-700",
  P4: "text-sky-600",
};

import { PRIORITY_BADGE_STYLES, PRIORITY_LABELS } from "@/lib/priority";
import type { Priority } from "@/types/task";

type PriorityBadgeProps = {
  priority: Priority;
};

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${PRIORITY_BADGE_STYLES[priority]}`}
    >
      {priority} · {PRIORITY_LABELS[priority]}
    </span>
  );
}

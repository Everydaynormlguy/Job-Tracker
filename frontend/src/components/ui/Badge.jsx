import { cn } from "../../lib/utils.js";

const tones = {
  Applied: "bg-cyan-300/16 text-cyan-100 border-cyan-200/18",
  Interview: "bg-amber-300/16 text-amber-100 border-amber-200/18",
  Offer: "bg-teal-300/18 text-teal-100 border-teal-200/18",
  Rejected: "bg-rose-300/16 text-rose-100 border-rose-200/18"
};

export const Badge = ({ status, children, className }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-md border px-2 py-1 text-xs font-semibold",
      tones[status] || "border-white/12 bg-white/10 text-white",
      className
    )}
  >
    {children || status}
  </span>
);

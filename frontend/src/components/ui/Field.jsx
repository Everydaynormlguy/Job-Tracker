import { cn } from "../../lib/utils.js";

const base =
  "min-h-11 w-full rounded-md border border-white/12 bg-black/25 px-3 py-2 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-teal-300";

export const Label = ({ className, ...props }) => (
  <label className={cn("mb-2 block text-sm font-medium text-white/75", className)} {...props} />
);

export const Input = ({ className, ...props }) => <input className={cn(base, className)} {...props} />;

export const Textarea = ({ className, ...props }) => (
  <textarea className={cn(base, "min-h-28 resize-y", className)} {...props} />
);

export const Select = ({ className, ...props }) => <select className={cn(base, className)} {...props} />;

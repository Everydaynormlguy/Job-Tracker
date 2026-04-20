import { cn } from "../../lib/utils.js";

export const Button = ({ className, variant = "primary", ...props }) => {
  const variants = {
    primary:
      "bg-teal-300 text-black hover:bg-teal-200 focus-visible:outline-teal-200 disabled:bg-white/20 disabled:text-white/40",
    secondary:
      "bg-white/10 text-white hover:bg-white/16 border border-white/12 disabled:text-white/40",
    danger: "bg-rose-400 text-black hover:bg-rose-300 disabled:bg-white/20 disabled:text-white/40",
    ghost: "bg-transparent text-white hover:bg-white/10"
  };

  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};

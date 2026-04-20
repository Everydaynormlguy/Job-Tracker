import { cn } from "../../lib/utils.js";

export const Card = ({ className, ...props }) => (
  <div className={cn("glass-panel rounded-lg p-5", className)} {...props} />
);

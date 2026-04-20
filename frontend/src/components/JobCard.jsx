import { motion } from "framer-motion";
import { CalendarDays, FileText, Pencil, Trash2 } from "lucide-react";
import { Badge } from "./ui/Badge.jsx";
import { Button } from "./ui/Button.jsx";
import { formatDate } from "../lib/utils.js";

export const JobCard = ({ job, onEdit, onDelete, onDragStart }) => (
  <motion.article
    layout
    draggable
    onDragStart={(event) => onDragStart(event, job)}
    className="rounded-lg border border-white/12 bg-black/25 p-4 shadow-glow transition hover:border-teal-200/30"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3 className="truncate text-lg font-semibold">{job.role}</h3>
        <p className="truncate text-sm text-white/58">{job.company}</p>
      </div>
      <Badge status={job.status} />
    </div>

    <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/55">
      <span className="inline-flex items-center gap-1">
        <CalendarDays size={14} />
        {formatDate(job.appliedDate)}
      </span>
      <span className="inline-flex items-center gap-1">
        <FileText size={14} />
        {job.resumeId?.versionName || "No resume"}
      </span>
    </div>

    {job.notes ? <p className="mt-3 line-clamp-3 text-sm text-white/70">{job.notes}</p> : null}

    <div className="mt-4 flex gap-2">
      <Button variant="secondary" className="h-9 flex-1 px-3" onClick={() => onEdit(job)}>
        <Pencil size={15} />
        Edit
      </Button>
      <Button variant="ghost" className="h-9 w-10 p-0 text-rose-100" onClick={() => onDelete(job._id)}>
        <Trash2 size={15} />
      </Button>
    </div>
  </motion.article>
);

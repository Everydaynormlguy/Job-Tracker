import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { JobCard } from "../components/JobCard.jsx";
import { JobFormModal } from "../components/JobFormModal.jsx";
import { PageHeader } from "../components/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { useJobMutations, useJobs } from "../hooks/useJobs.js";
import { cn } from "../lib/utils.js";

const statuses = ["Applied", "Interview", "Offer", "Rejected"];

export const JobBoard = () => {
  const { data: jobs = [], isLoading } = useJobs();
  const { createJob, updateJob, deleteJob } = useJobMutations();
  const [editingJob, setEditingJob] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [dragOver, setDragOver] = useState("");

  const grouped = useMemo(
    () =>
      statuses.reduce((acc, status) => {
        acc[status] = jobs.filter((job) => job.status === status);
        return acc;
      }, {}),
    [jobs]
  );

  const openCreate = () => {
    setEditingJob(null);
    setModalOpen(true);
  };

  const openEdit = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };

  const submit = async (payload) => {
    if (editingJob) {
      await updateJob.mutateAsync({ id: editingJob._id, ...payload });
    } else {
      await createJob.mutateAsync(payload);
    }

    setModalOpen(false);
    setEditingJob(null);
  };

  const dragStart = (event, job) => {
    event.dataTransfer.setData("application/job-id", job._id);
  };

  const drop = async (event, status) => {
    event.preventDefault();
    setDragOver("");
    const id = event.dataTransfer.getData("application/job-id");
    const job = jobs.find((item) => item._id === id);

    if (job && job.status !== status) {
      await updateJob.mutateAsync({
        id,
        company: job.company,
        role: job.role,
        status,
        appliedDate: job.appliedDate,
        notes: job.notes,
        resumeId: job.resumeId?._id || null
      });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Kanban"
        title="Job Board"
        description="Drag opportunities across the hiring journey and keep each application moving."
        action={
          <Button onClick={openCreate}>
            <Plus size={18} />
            Add application
          </Button>
        }
      />

      <div className="grid min-h-[640px] gap-4 xl:grid-cols-4">
        {statuses.map((status) => (
          <section
            key={status}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(status);
            }}
            onDragLeave={() => setDragOver("")}
            onDrop={(event) => drop(event, status)}
            className={cn(
              "glass-panel flex min-h-80 flex-col rounded-lg p-4 transition",
              dragOver === status && "border-teal-200/45 bg-teal-300/10"
            )}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{status}</h2>
              <span className="rounded-md bg-white/10 px-2 py-1 text-xs">{grouped[status]?.length || 0}</span>
            </div>

            <div className="grid flex-1 auto-rows-min gap-3">
              {isLoading ? (
                <p className="text-sm text-white/55">Loading...</p>
              ) : grouped[status]?.length ? (
                grouped[status].map((job) => (
                  <JobCard
                    key={job._id}
                    job={job}
                    onEdit={openEdit}
                    onDelete={deleteJob.mutate}
                    onDragStart={dragStart}
                  />
                ))
              ) : (
                <p className="rounded-lg border border-dashed border-white/15 p-4 text-sm text-white/45">Drop jobs here.</p>
              )}
            </div>
          </section>
        ))}
      </div>

      <JobFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        job={editingJob}
        onSubmit={submit}
        isPending={createJob.isPending || updateJob.isPending}
      />
    </>
  );
};

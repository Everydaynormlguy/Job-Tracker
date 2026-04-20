import { Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { JobFormModal } from "../components/JobFormModal.jsx";
import { PageHeader } from "../components/PageHeader.jsx";
import { StatCard } from "../components/StatCard.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { useAnalytics, useInsights, useJobMutations, useJobs } from "../hooks/useJobs.js";
import { formatDate, percent } from "../lib/utils.js";

export const Dashboard = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { data: jobs = [] } = useJobs();
  const { data: analytics } = useAnalytics();
  const { data: insights = [] } = useInsights();
  const { createJob } = useJobMutations();

  const recentJobs = jobs.slice(0, 5);

  const submit = async (payload) => {
    await createJob.mutateAsync(payload);
    setModalOpen(false);
  };

  return (
    <>
      <PageHeader
        eyebrow="Pipeline"
        title="Dashboard"
        description="A command center for your applications, conversion, and next follow-ups."
        action={
          <Button onClick={() => setModalOpen(true)}>
            <Plus size={18} />
            Add application
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total applications" value={analytics?.total ?? 0} hint="All tracked opportunities" />
        <StatCard label="Interview rate" value={percent(analytics?.interviewRate)} hint="Interview or offer status" />
        <StatCard label="Offer rate" value={percent(analytics?.offerRate)} hint="Offers won from applications" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Recent applications</h2>
            <Link className="text-sm font-semibold text-teal-200" to="/board">
              Open board
            </Link>
          </div>

          <div className="space-y-3">
            {recentJobs.length ? (
              recentJobs.map((job) => (
                <div key={job._id} className="flex flex-col gap-2 rounded-lg border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{job.role}</p>
                    <p className="text-sm text-white/55">{job.company} - {formatDate(job.appliedDate)}</p>
                  </div>
                  <Badge status={job.status} />
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-white/15 p-6 text-white/58">
                No applications yet. Add your first one and the dashboard will come alive.
              </p>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Insights</h2>
          <div className="mt-4 space-y-3">
            {insights.map((insight) => (
              <p key={insight} className="rounded-lg border border-white/10 bg-black/20 p-4 text-sm text-white/72">
                {insight}
              </p>
            ))}
          </div>
        </Card>
      </div>

      <JobFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={submit} isPending={createJob.isPending} />
    </>
  );
};

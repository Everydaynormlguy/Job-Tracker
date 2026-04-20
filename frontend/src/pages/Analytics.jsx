import { PageHeader } from "../components/PageHeader.jsx";
import { ResumePerformanceChart, StatusDistributionChart, WeeklyActivityChart } from "../components/Charts.jsx";
import { StatCard } from "../components/StatCard.jsx";
import { useAnalytics } from "../hooks/useJobs.js";
import { percent } from "../lib/utils.js";

export const Analytics = () => {
  const { data: analytics } = useAnalytics();

  return (
    <>
      <PageHeader
        eyebrow="Signal"
        title="Analytics"
        description="Understand activity, conversion, and which resume versions are producing better outcomes."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Applications" value={analytics?.total ?? 0} />
        <StatCard label="Interview rate" value={percent(analytics?.interviewRate)} />
        <StatCard label="Offer rate" value={percent(analytics?.offerRate)} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <WeeklyActivityChart data={analytics?.weeklyActivity || []} />
        <StatusDistributionChart data={analytics?.statusDistribution || []} />
        <div className="xl:col-span-2">
          <ResumePerformanceChart data={analytics?.resumePerformance || []} />
        </div>
      </div>
    </>
  );
};

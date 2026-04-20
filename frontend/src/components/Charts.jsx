import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card } from "./ui/Card.jsx";

const colors = ["#67e8f9", "#fcd34d", "#5eead4", "#fda4af"];

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border border-white/12 bg-black/85 p-3 text-sm">
      <p className="font-semibold">{label || payload[0].name}</p>
      <p className="text-white/70">{payload[0].value}</p>
    </div>
  );
};

export const WeeklyActivityChart = ({ data = [] }) => (
  <Card className="min-h-80">
    <h2 className="text-lg font-semibold">Weekly activity</h2>
    <div className="mt-5 h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5eead4" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#5eead4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="week" tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
          <YAxis allowDecimals={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
          <Tooltip content={<ChartTooltip />} />
          <Area type="monotone" dataKey="applications" stroke="#5eead4" fill="url(#activityFill)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export const StatusDistributionChart = ({ data = [] }) => (
  <Card className="min-h-80">
    <h2 className="text-lg font-semibold">Status distribution</h2>
    <div className="mt-5 h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={64} outerRadius={96} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {data.map((item, index) => (
        <div key={item.name} className="flex items-center gap-2 text-sm text-white/65">
          <span className="h-3 w-3 rounded-sm" style={{ background: colors[index % colors.length] }} />
          {item.name}: {item.value}
        </div>
      ))}
    </div>
  </Card>
);

export const ResumePerformanceChart = ({ data = [] }) => (
  <Card className="min-h-80">
    <h2 className="text-lg font-semibold">Resume performance</h2>
    <div className="mt-5 h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="versionName" tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
          <YAxis allowDecimals={false} tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }} />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="interviews" fill="#5eead4" radius={[6, 6, 0, 0]} />
          <Bar dataKey="offers" fill="#fcd34d" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

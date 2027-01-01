import { useState, useEffect, useMemo } from "react";
import {
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  ResponsiveContainer,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { BsBriefcaseFill, BsChatDotsFill, BsTrophyFill, BsXCircleFill, BsGraphUp } from "react-icons/bs";
import PageContainer from "../../components/layout/PageContainer";
import Loader from "../../components/common/Loader";
import { getApplications } from "../../api/applicationsApi";

// ─── colour tokens ───────────────────────────────────────────────────────────
const COLORS = {
  Applied:   "#3B82F6", // blue-500
  Interview: "#F59E0B", // amber-500
  Offer:     "#10B981", // emerald-500
  Rejected:  "#EF4444", // red-500
};

// ─── Custom Recharts tooltip ─────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-[#2a2d35] rounded-xl px-4 py-3 shadow-lg">
      {label && <p className="text-xs text-gray-400 mb-2">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="text-sm font-semibold" style={{ color: p.color || p.fill }}>
          {p.name}: <span className="text-white">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

// ─── stat card ───────────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, Icon, color }) => (
  <div className={`rounded-2xl border bg-[#16181d] p-4 sm:p-5 shadow-sm border-[#2a2d35]`}>
    <div className="flex items-start justify-between gap-2 mb-2 sm:mb-3">
      <p className="text-xs sm:text-sm text-gray-400 leading-tight">{label}</p>
      <div className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl shrink-0 ${color.iconWrapper}`}>
        <Icon className="text-sm sm:text-base" />
      </div>
    </div>
    <p className="text-2xl sm:text-4xl font-bold text-gray-100 tabular-nums mb-1">{value}</p>
    <p className="text-xs text-gray-500">{sub}</p>
  </div>
);

// ─── section wrapper ─────────────────────────────────────────────────────────
const ChartCard = ({ title, subtitle, children }) => (
  <div className="rounded-2xl border border-[#2a2d35] bg-[#16181d] p-6 shadow-sm">
    <div className="mb-5">
      <h3 className="text-lg font-bold text-gray-100">{title}</h3>
      {subtitle && <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// ─── main page ───────────────────────────────────────────────────────────────
const AnalyticsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState("");

  useEffect(() => {
    getApplications()
      .then((r) => setApplications(r.data || []))
      .catch(() => setError("Failed to load analytics data."))
      .finally(() => setLoading(false));
  }, []);

  // ── derived data ─────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total      = applications.length;
    const interviews = applications.filter((a) => a.status === "Interview").length;
    const offers     = applications.filter((a) => a.status === "Offer").length;
    const rejected   = applications.filter((a) => a.status === "Rejected").length;
    const successRate = total > 0 ? Math.round((offers / total) * 100) : 0;
    const interviewRate = total > 0 ? Math.round((interviews / total) * 100) : 0;
    return { total, interviews, offers, rejected, successRate, interviewRate };
  }, [applications]);

  // Status distribution for Pie chart
  const pieData = useMemo(() => [
    { name: "Applied",   value: applications.filter((a) => a.status === "Applied").length },
    { name: "Interview", value: stats.interviews },
    { name: "Offer",     value: stats.offers },
    { name: "Rejected",  value: stats.rejected },
  ].filter((d) => d.value > 0), [applications, stats]);

  // Applications per month (last 6 months) for Area chart
  const monthlyData = useMemo(() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        month: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
        Applied:   0,
        Interview: 0,
        Offer:     0,
        Rejected:  0,
      });
    }
    applications.forEach((app) => {
      const d = new Date(app.appliedDate || app.createdAt);
      const key = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      const slot = months.find((m) => m.month === key);
      if (slot) slot[app.status] = (slot[app.status] || 0) + 1;
    });
    return months;
  }, [applications]);

  // Applications per weekday for Bar chart
  const weekdayData = useMemo(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const counts = [0, 0, 0, 0, 0, 0, 0];
    applications.forEach((a) => {
      counts[new Date(a.appliedDate || a.createdAt).getDay()]++;
    });
    return days.map((label, i) => ({ label, count: counts[i] }));
  }, [applications]);

  // Top companies by application count
  const topCompanies = useMemo(() => {
    const map = {};
    applications.forEach((a) => {
      if (a.companyName) map[a.companyName] = (map[a.companyName] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  }, [applications]);

  if (loading) {
    return (
      <PageContainer>
        <Loader size="lg" fullScreen={false} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-1">Analytics</h1>
        <p className="text-sm sm:text-lg text-gray-400">
          Insights from your {applications.length} tracked application{applications.length !== 1 ? "s" : ""}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-800/40 text-red-300 text-sm">{error}</div>
      )}

      {/* Stats row — 2 cols on mobile, 4 on xl */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard
          label="Total Applications"
          value={stats.total}
          sub="All time"
          Icon={BsBriefcaseFill}
          color={{ iconWrapper: "bg-teal-600/10 text-teal-500" }}
        />
        <StatCard
          label="Interviews"
          value={stats.interviews}
          sub={`${stats.interviewRate}% conversion`}
          Icon={BsChatDotsFill}
          color={{ iconWrapper: "bg-amber-500/10 text-amber-400" }}
        />
        <StatCard
          label="Offers"
          value={stats.offers}
          sub={`${stats.successRate}% success rate`}
          Icon={BsTrophyFill}
          color={{ iconWrapper: "bg-emerald-500/10 text-emerald-400" }}
        />
        <StatCard
          label="Rejected"
          value={stats.rejected}
          sub="Keep going!"
          Icon={BsXCircleFill}
          color={{ iconWrapper: "bg-red-500/10 text-red-400" }}
        />
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl border border-[#2a2d35] bg-[#16181d] p-20 text-center shadow-sm">
          <BsGraphUp className="text-5xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-100 mb-2">No data yet</h3>
          <p className="text-gray-400">Add some applications to see your analytics.</p>
        </div>
      ) : (
        <>
          {/* Row 1: Area chart (monthly trend) + Pie (status) */}
          <div className="grid gap-6 lg:grid-cols-3 mb-6">
            <div className="lg:col-span-2">
              <ChartCard title="Applications Over Time" subtitle="Monthly breakdown by status (last 6 months)">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={monthlyData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                    <defs>
                      {Object.entries(COLORS).map(([key, col]) => (
                        <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor={col} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={col} stopOpacity={0} />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12, color: "#6b7280" }} />
                    {Object.entries(COLORS).map(([key, col]) => (
                      <Area
                        key={key}
                        type="monotone"
                        dataKey={key}
                        stroke={col}
                        strokeWidth={2}
                        fill={`url(#grad-${key})`}
                        dot={false}
                        activeDot={{ r: 4, strokeWidth: 0 }}
                      />
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            <div>
              <ChartCard title="Status Distribution" subtitle="Current breakdown">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={95}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={COLORS[entry.name]} opacity={0.9} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {pieData.map((d) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[d.name] }} />
                      <span className="text-xs text-gray-400">{d.name}</span>
                      <span className="text-xs font-bold text-gray-100 ml-auto">{d.value}</span>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>
          </div>

          {/* Row 2: Bar chart (weekday) + Top companies */}
          <div className="grid gap-6 lg:grid-cols-2">
              <ChartCard title="Applications by Day of Week" subtitle="When you apply most often">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weekdayData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="" vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" name="Applications" radius={[6, 6, 0, 0]}>
                    {weekdayData.map((entry) => (
                      <Cell
                        key={entry.label}
                        fill={entry.count > 0 ? "#3B82F6" : "#e5e7eb"}
                        className={entry.count === 0 ? "" : ""}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Top Companies" subtitle="Most applied-to companies">
              {topCompanies.length > 0 ? (
                <div className="space-y-3 mt-1">
                  {topCompanies.map((c, i) => {
                    const pct = Math.round((c.count / stats.total) * 100);
                    return (
                      <div key={c.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-lg bg-teal-600/10 bg-teal-600/15 text-teal-500 text-xs font-bold flex items-center justify-center">
                              {c.name.charAt(0).toUpperCase()}
                            </span>
                            <span className="text-sm font-medium text-gray-100 truncate max-w-[160px]">{c.name}</span>
                          </div>
                          <span className="text-sm font-bold text-gray-300 tabular-nums">{c.count}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#20232a] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-teal-600 transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-gray-500 py-8 text-center">No company data yet</p>
              )}
            </ChartCard>
          </div>
        </>
      )}
    </PageContainer>
  );
};

export default AnalyticsPage;

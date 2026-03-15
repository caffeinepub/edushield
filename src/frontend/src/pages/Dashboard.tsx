import { Activity, AlertTriangle, TrendingUp, Users } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { deptRiskData, mockNotifications, mockStudents } from "../lib/mockData";

const RISK_COLORS = { low: "#10b981", medium: "#f59e0b", high: "#f43f5e" };

export default function Dashboard() {
  const total = mockStudents.length;
  const high = mockStudents.filter((s) => s.riskCategory === "high").length;
  const medium = mockStudents.filter((s) => s.riskCategory === "medium").length;
  const low = mockStudents.filter((s) => s.riskCategory === "low").length;
  const successRate = 73;

  const pieData = [
    { name: "Low Risk", value: low, color: "#10b981" },
    { name: "Medium Risk", value: medium, color: "#f59e0b" },
    { name: "High Risk", value: high, color: "#f43f5e" },
  ];

  const kpis = [
    {
      label: "Total Students",
      value: total,
      icon: Users,
      color: "text-indigo-400",
      bg: "bg-indigo-900/30",
    },
    {
      label: "High Risk",
      value: high,
      icon: AlertTriangle,
      color: "text-rose-400",
      bg: "bg-rose-900/30",
    },
    {
      label: "Medium Risk",
      value: medium,
      icon: Activity,
      color: "text-amber-400",
      bg: "bg-amber-900/30",
    },
    {
      label: "Intervention Success",
      value: `${successRate}%`,
      icon: TrendingUp,
      color: "text-emerald-400",
      bg: "bg-emerald-900/30",
    },
  ];

  const highRisk = mockStudents
    .filter((s) => s.riskCategory === "high")
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Overview of student dropout risk across your institution
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-9 h-9 rounded-xl ${k.bg} flex items-center justify-center`}
              >
                <k.icon size={18} className={k.color} />
              </div>
              <span className="text-gray-400 text-sm">{k.label}</span>
            </div>
            <div className={`text-3xl font-black ${k.color}`}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">Risk Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((e) => (
                  <Cell key={e.name} fill={e.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: 8,
                  color: "#f3f4f6",
                }}
              />
              <Legend
                formatter={(v) => (
                  <span style={{ color: "#9ca3af", fontSize: 12 }}>{v}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">
            Department-wise Risk
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptRiskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="dept" tick={{ fill: "#9ca3af", fontSize: 12 }} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: 8,
                  color: "#f3f4f6",
                }}
              />
              <Legend
                formatter={(v) => (
                  <span style={{ color: "#9ca3af", fontSize: 12 }}>{v}</span>
                )}
              />
              <Bar
                dataKey="high"
                fill={RISK_COLORS.high}
                name="High"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="medium"
                fill={RISK_COLORS.medium}
                name="Medium"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="low"
                fill={RISK_COLORS.low}
                name="Low"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* High risk students */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-4">
          High Risk Students — Immediate Attention
        </h2>
        <div className="space-y-3">
          {highRisk.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-4 p-3 bg-gray-800/50 rounded-xl border border-gray-700"
            >
              <div className="w-9 h-9 rounded-full bg-rose-900/50 flex items-center justify-center text-rose-400 font-bold text-sm">
                {s.name[0]}
              </div>
              <div className="flex-1">
                <div className="font-medium text-white text-sm">{s.name}</div>
                <div className="text-xs text-gray-400">
                  {s.department} • Year {s.year.toString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-rose-400 font-bold">
                  {s.dropoutRiskScore}%
                </div>
                <div className="text-xs text-gray-500">Risk Score</div>
              </div>
              <div className="w-24 bg-gray-700 rounded-full h-2">
                <div
                  className="bg-rose-500 h-2 rounded-full"
                  style={{ width: `${s.dropoutRiskScore}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

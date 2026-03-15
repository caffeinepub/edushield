import { Download } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { attendanceTrend, deptRiskData, mockStudents } from "../lib/mockData";

const LINE_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#f43f5e", "#8b5cf6"];
const DEPTS = ["CS", "EEE", "ME", "CE", "IT"];

export default function Analytics() {
  const pieData = [
    {
      name: "Low Risk",
      value: mockStudents.filter((s) => s.riskCategory === "low").length,
      color: "#10b981",
    },
    {
      name: "Medium Risk",
      value: mockStudents.filter((s) => s.riskCategory === "medium").length,
      color: "#f59e0b",
    },
    {
      name: "High Risk",
      value: mockStudents.filter((s) => s.riskCategory === "high").length,
      color: "#f43f5e",
    },
  ];

  const heatmapData = DEPTS.map((d) => ({
    dept: d,
    low: mockStudents.filter(
      (s) => s.department === d && s.riskCategory === "low",
    ).length,
    medium: mockStudents.filter(
      (s) => s.department === d && s.riskCategory === "medium",
    ).length,
    high: mockStudents.filter(
      (s) => s.department === d && s.riskCategory === "high",
    ).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            Comprehensive dropout risk analytics and trends
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-sm text-gray-300 hover:text-white transition-all"
        >
          <Download size={16} /> Export Report
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">
            Attendance Trends (6 Months)
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 12 }} />
              <YAxis
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                domain={[50, 100]}
              />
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
              {DEPTS.map((d, i) => (
                <Line
                  key={d}
                  type="monotone"
                  dataKey={d}
                  stroke={LINE_COLORS[i]}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">
            Overall Risk Distribution
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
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
            Department Risk Comparison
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
                fill="#f43f5e"
                name="High"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="medium"
                fill="#f59e0b"
                name="Medium"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="low"
                fill="#10b981"
                name="Low"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">
            Risk Heatmap by Department
          </h2>
          <div className="space-y-3">
            {heatmapData.map((d) => (
              <div key={d.dept} className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-8">{d.dept}</span>
                <div className="flex gap-1 flex-1">
                  {Array.from({ length: d.high }).map((_, i) => (
                    <div
                      key={`${d.dept}-high-${i}`}
                      className="w-6 h-6 rounded bg-rose-500/80 border border-rose-600/50"
                      title="High Risk"
                    />
                  ))}
                  {Array.from({ length: d.medium }).map((_, i) => (
                    <div
                      key={`${d.dept}-med-${i}`}
                      className="w-6 h-6 rounded bg-amber-500/80 border border-amber-600/50"
                      title="Medium Risk"
                    />
                  ))}
                  {Array.from({ length: d.low }).map((_, i) => (
                    <div
                      key={`${d.dept}-low-${i}`}
                      className="w-6 h-6 rounded bg-emerald-500/80 border border-emerald-600/50"
                      title="Low Risk"
                    />
                  ))}
                </div>
                <span className="text-gray-500 text-xs">
                  {d.high + d.medium + d.low} students
                </span>
              </div>
            ))}
            <div className="flex gap-4 mt-2 pt-2 border-t border-gray-800">
              {(
                [
                  ["#f43f5e", "High"],
                  ["#f59e0b", "Medium"],
                  ["#10b981", "Low"],
                ] as const
              ).map(([c, l]) => (
                <div
                  key={l}
                  className="flex items-center gap-1.5 text-xs text-gray-400"
                >
                  <div className="w-3 h-3 rounded" style={{ background: c }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

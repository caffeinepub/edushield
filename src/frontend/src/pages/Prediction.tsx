import {
  BookOpen,
  BrainCircuit,
  DollarSign,
  Heart,
  Search,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Student } from "../backend.d";
import { mockStudents } from "../lib/mockData";

const featureImportance = (s: Student) =>
  [
    {
      feature: "Attendance",
      value: Math.round((100 - s.attendancePercentage) * 0.3),
      fill: "#6366f1",
    },
    {
      feature: "Internal Marks",
      value: Math.round((100 - s.internalMarks) * 0.25),
      fill: "#8b5cf6",
    },
    {
      feature: "Assignment Rate",
      value: Math.round((100 - s.assignmentSubmissionRate) * 0.2),
      fill: "#a78bfa",
    },
    {
      feature: "Mental Health",
      value: Math.round((10 - s.mentalHealthScore) * 1.5),
      fill: "#c4b5fd",
    },
    {
      feature: "Family Income",
      value:
        s.familyIncomeLevel === "Low"
          ? 20
          : s.familyIncomeLevel === "Medium"
            ? 10
            : 3,
      fill: "#ddd6fe",
    },
    {
      feature: "Travel Distance",
      value: Math.round(s.travelDistanceKm * 0.3),
      fill: "#ede9fe",
    },
    {
      feature: "Past GPA",
      value: Math.round((10 - s.pastGPA) * 2),
      fill: "#f5f3ff",
    },
  ].sort((a, b) => b.value - a.value);

const recs: Record<
  string,
  { icon: React.ElementType; title: string; desc: string; color: string }[]
> = {
  high: [
    {
      icon: BookOpen,
      title: "Academic Tutoring",
      desc: "Enroll in remedial classes and assign a peer tutor immediately.",
      color: "text-indigo-400",
    },
    {
      icon: DollarSign,
      title: "Financial Aid",
      desc: "Apply for emergency scholarship or fee waiver program.",
      color: "text-emerald-400",
    },
    {
      icon: Heart,
      title: "Mental Health Counseling",
      desc: "Schedule weekly sessions with campus psychologist.",
      color: "text-rose-400",
    },
    {
      icon: Users,
      title: "Parent Engagement",
      desc: "Conduct parent meeting within 7 days to discuss intervention plan.",
      color: "text-amber-400",
    },
  ],
  medium: [
    {
      icon: BookOpen,
      title: "Academic Support",
      desc: "Provide additional study resources and assignment assistance.",
      color: "text-indigo-400",
    },
    {
      icon: Heart,
      title: "Wellness Check",
      desc: "Monthly counseling check-in to monitor mental well-being.",
      color: "text-rose-400",
    },
  ],
  low: [
    {
      icon: BookOpen,
      title: "Keep Up the Work",
      desc: "Student is performing well. Encourage continued participation.",
      color: "text-emerald-400",
    },
  ],
};

function RiskGauge({ score }: { score: number }) {
  const color = score >= 70 ? "#f43f5e" : score >= 40 ? "#f59e0b" : "#10b981";
  const pct = score / 100;
  const r = 80;
  const cx = 100;
  const cy = 100;
  const startAngle = Math.PI;
  const sweep = pct * Math.PI;
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(startAngle + sweep);
  const y2 = cy + r * Math.sin(startAngle + sweep);
  const large = sweep > Math.PI ? 1 : 0;

  return (
    <div
      data-ocid="prediction.risk_card"
      className="flex flex-col items-center"
    >
      <svg
        width="200"
        height="110"
        viewBox="0 0 200 110"
        aria-label={`Risk score: ${score}%`}
      >
        <title>Risk Score Gauge</title>
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#1f2937"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <text
          x="100"
          y="95"
          textAnchor="middle"
          fill="white"
          fontSize="28"
          fontWeight="900"
        >
          {score}%
        </text>
      </svg>
      <span
        className={`text-sm font-semibold ${score >= 70 ? "text-rose-400" : score >= 40 ? "text-amber-400" : "text-emerald-400"}`}
      >
        {score >= 70 ? "High Risk" : score >= 40 ? "Medium Risk" : "Low Risk"}
      </span>
    </div>
  );
}

export default function Prediction() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Student | null>(null);
  const filtered = mockStudents.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Prediction Panel</h1>
        <p className="text-gray-400 text-sm mt-1">
          Explainable dropout risk prediction per student
        </p>
      </div>
      <div
        className="grid lg:grid-cols-3 gap-6"
        style={{ minHeight: "calc(100vh - 200px)" }}
      >
        <div className="bg-gray-900 border border-gray-800 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-800">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                data-ocid="prediction.search_input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student..."
                className="w-full pl-8 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((s) => (
              <button
                type="button"
                key={s.id}
                onClick={() => setSelected(s)}
                className={`w-full flex items-center gap-3 px-4 py-3 border-b border-gray-800/50 hover:bg-gray-800/50 transition-all text-left ${
                  selected?.id === s.id
                    ? "bg-indigo-900/20 border-l-2 border-l-indigo-500"
                    : ""
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {s.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-white text-sm truncate">
                    {s.name}
                  </div>
                  <div className="text-gray-500 text-xs">{s.department}</div>
                </div>
                <span
                  className={`text-xs font-bold ${s.riskCategory === "high" ? "text-rose-400" : s.riskCategory === "medium" ? "text-amber-400" : "text-emerald-400"}`}
                >
                  {s.dropoutRiskScore}%
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 overflow-y-auto space-y-4">
          {!selected ? (
            <div className="h-full flex items-center justify-center bg-gray-900 border border-gray-800 rounded-2xl">
              <div className="text-center text-gray-500">
                <BrainCircuit size={48} className="mx-auto mb-3 opacity-30" />
                <p>Select a student to view prediction</p>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-indigo-900/50 text-indigo-400 flex items-center justify-center font-bold text-lg">
                    {selected.name[0]}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      {selected.name}
                    </h2>
                    <p className="text-gray-400 text-sm">
                      {selected.department} &bull; Year{" "}
                      {selected.year.toString()} &bull; {selected.email}
                    </p>
                  </div>
                </div>
                <RiskGauge score={selected.dropoutRiskScore} />
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <BrainCircuit size={16} className="text-indigo-400" />
                  Explainable AI &mdash; Feature Contributions
                </h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart
                    data={featureImportance(selected)}
                    layout="vertical"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1f2937"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tick={{ fill: "#9ca3af", fontSize: 11 }}
                    />
                    <YAxis
                      type="category"
                      dataKey="feature"
                      tick={{ fill: "#9ca3af", fontSize: 11 }}
                      width={110}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#111827",
                        border: "1px solid #374151",
                        borderRadius: 8,
                        color: "#f3f4f6",
                      }}
                    />
                    <Bar
                      dataKey="value"
                      name="Risk Contribution"
                      radius={[0, 4, 4, 0]}
                    >
                      {featureImportance(selected).map((e) => (
                        <Cell key={e.feature} fill={e.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h3 className="font-semibold text-white mb-4">
                  AI Counseling Recommendations
                </h3>
                <div className="space-y-3">
                  {(recs[selected.riskCategory] ?? recs.low).map((rec) => (
                    <div
                      key={rec.title}
                      className="flex items-start gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700"
                    >
                      <div className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                        <rec.icon size={18} className={rec.color} />
                      </div>
                      <div>
                        <div className={`font-medium text-sm ${rec.color}`}>
                          {rec.title}
                        </div>
                        <div className="text-gray-400 text-xs mt-0.5">
                          {rec.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

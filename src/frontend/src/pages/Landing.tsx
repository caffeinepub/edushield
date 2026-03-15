import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BrainCircuit,
  CheckCircle,
  HeartHandshake,
  Shield,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Dropout Prediction",
    desc: "XGBoost model predicts dropout risk 0-100% using 7 student features with 94% accuracy.",
  },
  {
    icon: BarChart3,
    title: "Smart Risk Dashboard",
    desc: "Real-time KPI cards, department heatmaps, and attendance trend charts.",
  },
  {
    icon: HeartHandshake,
    title: "Counseling System",
    desc: "Personalized AI-generated intervention recommendations per student risk profile.",
  },
  {
    icon: Bell,
    title: "Early Warning Alerts",
    desc: "Automatic notifications when students cross risk thresholds.",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    desc: "Separate panels for Admin, Faculty, and Counselors with tailored views.",
  },
  {
    icon: Shield,
    title: "Explainable AI",
    desc: "Feature importance charts show exactly why a student is flagged as high risk.",
  },
];

const stats = [
  { value: "2,400+", label: "Students Monitored" },
  { value: "94.2%", label: "Model Accuracy" },
  { value: "67%", label: "Dropout Reduction" },
  { value: "12 sec", label: "Avg Prediction Time" },
];

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 px-8 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
          <Shield size={18} />
        </div>
        <span className="font-bold text-lg">EduShield</span>
        <div className="ml-auto flex gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/login" })}
            className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/login" })}
            className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>

      <section className="relative px-8 py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-gray-950 to-purple-900/20 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-700/50 text-indigo-300 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            AI-Powered Education Intelligence Platform
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            Predict.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Prevent.
            </span>
            <br />
            Empower.
          </h1>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            EduShield uses machine learning to identify at-risk students early
            and connect them with the support they need before it is too late.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              type="button"
              onClick={() => navigate({ to: "/login" })}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/25"
            >
              Launch Dashboard <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-gray-700 hover:border-gray-500 rounded-xl font-semibold text-gray-300 hover:text-white transition-all"
            >
              View Demo
            </button>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 px-8 py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black text-indigo-400 mb-1">
                {s.value}
              </div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Everything you need to{" "}
          <span className="text-indigo-400">protect students</span>
        </h2>
        <p className="text-gray-400 text-center mb-16">
          A complete early intervention platform built for modern educational
          institutions.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700/50 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-900/50 flex items-center justify-center mb-4">
                <f.icon size={20} className="text-indigo-400" />
              </div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 py-20 text-center">
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-indigo-900/40 to-purple-900/30 border border-indigo-700/30 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Ready to protect your students?
          </h2>
          <p className="text-gray-400 mb-8">
            Join institutions using EduShield to reduce dropout rates by up to
            67%.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/login" })}
            className="flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-semibold text-lg mx-auto transition-all"
          >
            Get Started Free <ArrowRight size={20} />
          </button>
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500">
            {[
              "No credit card required",
              "Free for up to 500 students",
              "FERPA compliant",
            ].map((t) => (
              <span key={t} className="flex items-center gap-1">
                <CheckCircle size={14} className="text-emerald-500" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-8 py-6 text-center text-gray-500 text-sm">
        &copy; 2026 EduShield. Built on Internet Computer.
      </footer>
    </div>
  );
}

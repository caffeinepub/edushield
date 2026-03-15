import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Database,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Send,
  Settings,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { mockNotifications } from "../lib/mockData";

const navItems = [
  {
    to: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    ocid: "nav.dashboard.link",
  },
  {
    to: "/students",
    icon: Users,
    label: "Students",
    ocid: "nav.students.link",
  },
  {
    to: "/prediction",
    icon: BrainCircuit,
    label: "AI Prediction",
    ocid: "nav.prediction.link",
  },
  {
    to: "/counseling",
    icon: HeartHandshake,
    label: "Counseling",
    ocid: "nav.counseling.link",
  },
  {
    to: "/analytics",
    icon: BarChart3,
    label: "Analytics",
    ocid: "nav.analytics.link",
  },
  {
    to: "/training",
    icon: Database,
    label: "Model Training",
    ocid: "nav.training.link",
  },
  {
    to: "/settings",
    icon: Settings,
    label: "Settings",
    ocid: "nav.settings.link",
  },
] as const;

const chatResponses: Record<string, string> = {
  risk: "Risk is calculated using attendance (30%), marks (25%), assignment rate (20%), mental health (15%), and other factors (10%).",
  "high risk":
    "High risk (>70%) means the student needs immediate intervention. Check the Counseling panel.",
  session:
    "Go to Counseling Management to schedule a session. Select a student and click 'Schedule Session'.",
  prediction:
    "The AI Prediction panel shows each student's dropout probability with explainable feature importance.",
  hello:
    "Hello! I'm EduShield Assistant. Ask me about risk prediction, counseling, or student support.",
  help: "I can help with: dropout risk calculation, scheduling counseling, understanding predictions, and student support.",
};

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "bot"; text: string }[]
  >([{ role: "bot", text: "Hi! I'm EduShield AI Assistant. How can I help?" }]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim().toLowerCase();
    setMessages((m) => [...m, { role: "user", text: input.trim() }]);
    setInput("");
    const key = Object.keys(chatResponses).find((k) => userMsg.includes(k));
    const reply = key
      ? chatResponses[key]
      : "I don't have specific information on that. Please contact your faculty advisor or check the dashboard.";
    setTimeout(
      () => setMessages((m) => [...m, { role: "bot", text: reply }]),
      600,
    );
  };

  return (
    <>
      <button
        type="button"
        data-ocid="chatbot.open_modal_button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl flex items-center justify-center transition-all"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-80 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col"
          style={{ height: 380 }}
        >
          <div className="p-3 border-b border-gray-700 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <BrainCircuit size={16} className="text-white" />
            </div>
            <span className="font-semibold text-white text-sm">
              EduShield Assistant
            </span>
            <span className="ml-auto w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((m, i) => (
              /* biome-ignore lint/suspicious/noArrayIndexKey: chat messages list */ <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 rounded-xl text-xs ${m.role === "user" ? "bg-indigo-600 text-white" : "bg-gray-800 text-gray-200"}`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-700 flex gap-2">
            <input
              data-ocid="chatbot.input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask something..."
              className="flex-1 bg-gray-800 text-white text-xs rounded-lg px-3 py-2 outline-none border border-gray-700 focus:border-indigo-500"
            />
            <button
              type="button"
              data-ocid="chatbot.submit_button"
              onClick={send}
              className="w-8 h-8 rounded-lg bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { clear } = useInternetIdentity();
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = mockNotifications.filter((n) => !n.isRead).length;
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <aside
        className={`${collapsed ? "w-16" : "w-60"} transition-all duration-200 bg-gray-900 border-r border-gray-800 flex flex-col flex-shrink-0`}
      >
        <div className="p-4 flex items-center gap-3 border-b border-gray-800">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-white text-sm">EduShield</span>
          )}
        </div>
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={item.ocid}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <item.icon size={18} className="flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="p-2 border-t border-gray-800">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 w-full text-sm transition-all"
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <>
                <ChevronLeft size={18} />
                <span>Collapse</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => clear()}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-gray-800 w-full text-sm transition-all mt-1"
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center px-6 gap-4">
          <div className="flex-1" />
          <div className="relative">
            <button
              type="button"
              data-ocid="notifications.button"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all"
            >
              <Bell size={18} />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
            {notifOpen && (
              <div
                data-ocid="notifications.dropdown_menu"
                className="absolute right-0 top-11 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50"
              >
                <div className="p-3 border-b border-gray-700 font-semibold text-sm text-white">
                  Notifications
                </div>
                {mockNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 border-b border-gray-800 text-xs ${!n.isRead ? "bg-gray-800/50" : ""}`}
                  >
                    <div
                      className={`font-medium ${n.type === "highRisk" ? "text-rose-400" : n.type === "mediumRisk" ? "text-amber-400" : "text-emerald-400"}`}
                    >
                      {n.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            A
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
      <ChatBot />
    </div>
  );
}

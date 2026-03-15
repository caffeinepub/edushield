import {
  BookOpen,
  Calendar,
  DollarSign,
  Heart,
  Plus,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { CounselingSession } from "../backend.d";
import { SessionStatus, SessionType } from "../backend.d";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { mockSessions, mockStudents } from "../lib/mockData";

const typeIcon = {
  academic: BookOpen,
  financial: DollarSign,
  mental_health: Heart,
  parent_engagement: Users,
};
const typeColor = {
  academic: "text-indigo-400",
  financial: "text-emerald-400",
  mental_health: "text-rose-400",
  parent_engagement: "text-amber-400",
};
const statusBadge = {
  scheduled: "bg-blue-900/50 text-blue-400 border-blue-700/50",
  completed: "bg-emerald-900/50 text-emerald-400 border-emerald-700/50",
  cancelled: "bg-gray-800 text-gray-400 border-gray-700",
};

export default function Counseling() {
  const highRisk = mockStudents.filter((s) => s.riskCategory !== "low");
  const [selectedId, setSelectedId] = useState<string>(highRisk[0]?.id ?? "");
  const [sessions, setSessions] = useState<CounselingSession[]>(mockSessions);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    sessionType: SessionType.academic,
    counselorName: "",
    notes: "",
    sessionDate: "",
  });

  const studentSessions = sessions.filter((s) => s.studentId === selectedId);
  const selectedStudent = mockStudents.find((s) => s.id === selectedId);

  const handleSchedule = () => {
    const s: CounselingSession = {
      id: `cs${Date.now()}`,
      studentId: selectedId,
      counselorName: form.counselorName,
      sessionDate: BigInt(Date.now()),
      sessionType: form.sessionType,
      status: SessionStatus.scheduled,
      notes: form.notes,
      outcome: "",
    };
    setSessions((prev) => [s, ...prev]);
    setOpen(false);
    setForm({
      sessionType: SessionType.academic,
      counselorName: "",
      notes: "",
      sessionDate: "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Counseling Management
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Track and schedule student counseling sessions
          </p>
        </div>
        <button
          type="button"
          data-ocid="counseling.open_modal_button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition-all"
        >
          <Plus size={16} /> Schedule Session
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Student list */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-gray-800 font-semibold text-white text-sm">
            At-Risk Students
          </div>
          {highRisk.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => setSelectedId(s.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 border-b border-gray-800/50 hover:bg-gray-800/50 transition-all text-left ${
                selectedId === s.id
                  ? "bg-indigo-900/20 border-l-2 border-l-indigo-500"
                  : ""
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full flex-shrink-0 ${s.riskCategory === "high" ? "bg-rose-500" : "bg-amber-500"}`}
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-white text-sm truncate">
                  {s.name}
                </div>
                <div className="text-gray-500 text-xs">{s.department}</div>
              </div>
              <span
                className={`text-xs font-bold ${s.riskCategory === "high" ? "text-rose-400" : "text-amber-400"}`}
              >
                {s.dropoutRiskScore}%
              </span>
            </button>
          ))}
        </div>

        {/* Sessions */}
        <div className="lg:col-span-2 space-y-4">
          {selectedStudent && (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-900/50 text-rose-400 font-bold flex items-center justify-center">
                  {selectedStudent.name[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-white">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-gray-400 text-xs">
                    {selectedStudent.department} • Risk:{" "}
                    <span
                      className={
                        selectedStudent.riskCategory === "high"
                          ? "text-rose-400"
                          : "text-amber-400"
                      }
                    >
                      {selectedStudent.dropoutRiskScore}%
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}
          <div className="space-y-3">
            {studentSessions.length === 0 ? (
              <div
                data-ocid="counseling.empty_state"
                className="text-center py-12 text-gray-500 bg-gray-900 border border-gray-800 rounded-2xl"
              >
                <Calendar size={32} className="mx-auto mb-2 opacity-30" />
                <p>No sessions yet. Schedule one above.</p>
              </div>
            ) : (
              studentSessions.map((s, i) => {
                const Icon =
                  typeIcon[s.sessionType as keyof typeof typeIcon] ?? BookOpen;
                const iconColor =
                  typeColor[s.sessionType as keyof typeof typeColor] ??
                  "text-indigo-400";
                return (
                  <div
                    key={s.id}
                    data-ocid={
                      i === 0 ? "counseling.session.item.1" : undefined
                    }
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className={iconColor} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-medium text-white text-sm capitalize">
                            {s.sessionType.replace("_", " ")}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs border ${statusBadge[s.status as keyof typeof statusBadge] ?? statusBadge.scheduled} capitalize`}
                          >
                            {s.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-xs">
                          Counselor: {s.counselorName} •{" "}
                          {new Date(
                            Number(s.sessionDate) * 1000,
                          ).toLocaleDateString()}
                        </p>
                        {s.notes && (
                          <p className="text-gray-300 text-sm mt-2">
                            {s.notes}
                          </p>
                        )}
                        {s.outcome && (
                          <p className="text-emerald-400 text-xs mt-1">
                            Outcome: {s.outcome}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-ocid="counseling.dialog"
          className="bg-gray-900 border-gray-700 text-white"
        >
          <DialogHeader>
            <DialogTitle>Schedule Counseling Session</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label className="text-gray-300 text-xs">Session Type</Label>
              <Select
                value={form.sessionType}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, sessionType: v as SessionType }))
                }
              >
                <SelectTrigger
                  data-ocid="counseling.select"
                  className="bg-gray-800 border-gray-700 text-white mt-1"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="academic" className="text-gray-200">
                    Academic Tutoring
                  </SelectItem>
                  <SelectItem value="financial" className="text-gray-200">
                    Financial Aid
                  </SelectItem>
                  <SelectItem value="mental_health" className="text-gray-200">
                    Mental Health
                  </SelectItem>
                  <SelectItem
                    value="parent_engagement"
                    className="text-gray-200"
                  >
                    Parent Engagement
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-300 text-xs">Counselor Name</Label>
              <Input
                data-ocid="counseling.input"
                value={form.counselorName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, counselorName: e.target.value }))
                }
                className="bg-gray-800 border-gray-700 text-white mt-1"
                placeholder="Dr. Name"
              />
            </div>
            <div>
              <Label className="text-gray-300 text-xs">Notes</Label>
              <textarea
                data-ocid="counseling.textarea"
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm mt-1 resize-none focus:outline-none focus:border-indigo-500"
                rows={3}
                placeholder="Session notes..."
              />
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-4">
            <button
              type="button"
              data-ocid="counseling.cancel_button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="button"
              data-ocid="counseling.submit_button"
              onClick={handleSchedule}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
            >
              Schedule
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

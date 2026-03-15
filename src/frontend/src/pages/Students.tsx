import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import type { Student } from "../backend.d";
import { RiskCategory } from "../backend.d";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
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
import { mockStudents } from "../lib/mockData";

const riskBadge = (r: string) => {
  if (r === "high") return "bg-rose-900/50 text-rose-400 border-rose-700/50";
  if (r === "medium")
    return "bg-amber-900/50 text-amber-400 border-amber-700/50";
  return "bg-emerald-900/50 text-emerald-400 border-emerald-700/50";
};

const PAGE_SIZE = 10;

const emptyForm = (): Partial<Student> => ({
  name: "",
  email: "",
  department: "CS",
  year: BigInt(1),
  attendancePercentage: 75,
  internalMarks: 60,
  assignmentSubmissionRate: 70,
  familyIncomeLevel: "Medium",
  travelDistanceKm: 10,
  mentalHealthScore: 7,
  pastGPA: 7.0,
  dropoutRiskScore: 0,
  riskCategory: RiskCategory.low,
  enrolledDate: BigInt(Date.now()),
  isActive: true,
});

export default function Students() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Student>>(emptyForm());

  const filtered = students.filter((s) => {
    const matchSearch =
      !search || s.name.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "all" || s.department === deptFilter;
    const matchRisk = riskFilter === "all" || s.riskCategory === riskFilter;
    return matchSearch && matchDept && matchRisk;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const depts = ["all", ...[...new Set(students.map((s) => s.department))]];

  const computeRisk = (
    f: Partial<Student>,
  ): { score: number; cat: RiskCategory } => {
    const score = Math.round(
      (100 - (f.attendancePercentage ?? 75)) * 0.3 +
        (100 - (f.internalMarks ?? 60)) * 0.25 +
        (100 - (f.assignmentSubmissionRate ?? 70)) * 0.2 +
        (10 - (f.mentalHealthScore ?? 7)) * 1.5 +
        (f.familyIncomeLevel === "Low"
          ? 20
          : f.familyIncomeLevel === "Medium"
            ? 10
            : 0),
    );
    const clamped = Math.min(100, Math.max(0, score));
    const cat =
      clamped >= 70
        ? RiskCategory.high
        : clamped >= 40
          ? RiskCategory.medium
          : RiskCategory.low;
    return { score: clamped, cat };
  };

  const handleAdd = () => {
    const { score, cat } = computeRisk(form);
    const newS: Student = {
      ...(form as Student),
      id: `s${Date.now()}`,
      dropoutRiskScore: score,
      riskCategory: cat,
    };
    setStudents((prev) => [newS, ...prev]);
    setAddOpen(false);
    setForm(emptyForm());
  };

  const handleEdit = () => {
    if (!editStudent) return;
    const { score, cat } = computeRisk(form);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === editStudent.id
          ? {
              ...editStudent,
              ...form,
              dropoutRiskScore: score,
              riskCategory: cat,
            }
          : s,
      ),
    );
    setEditStudent(null);
  };

  const handleDelete = () => {
    if (!deleteId) return;
    setStudents((prev) => prev.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  const openEdit = (s: Student) => {
    setEditStudent(s);
    setForm({ ...s });
  };

  const F = ({
    label,
    field,
    type = "text",
  }: { label: string; field: keyof Student; type?: string }) => (
    <div>
      <Label className="text-gray-300 text-xs">{label}</Label>
      <Input
        type={type}
        value={form[field]?.toString() ?? ""}
        onChange={(e) =>
          setForm((f) => ({
            ...f,
            [field]:
              type === "number" ? Number(e.target.value) : e.target.value,
          }))
        }
        className="bg-gray-800 border-gray-700 text-white mt-1"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Student Database</h1>
          <p className="text-gray-400 text-sm mt-1">
            {filtered.length} students found
          </p>
        </div>
        <button
          type="button"
          data-ocid="student.add_button"
          onClick={() => {
            setForm(emptyForm());
            setAddOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition-all"
        >
          <Plus size={16} /> Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            data-ocid="student.search_input"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search students..."
            className="w-full pl-9 pr-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <Select
          value={deptFilter}
          onValueChange={(v) => {
            setDeptFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-36 bg-gray-900 border-gray-700 text-gray-200">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent className="bg-gray-900 border-gray-700">
            {depts.map((d) => (
              <SelectItem key={d} value={d} className="text-gray-200">
                {d === "all" ? "All Depts" : d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={riskFilter}
          onValueChange={(v) => {
            setRiskFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-36 bg-gray-900 border-gray-700 text-gray-200">
            <SelectValue placeholder="Risk" />
          </SelectTrigger>
          <SelectContent className="bg-gray-900 border-gray-700">
            <SelectItem value="all" className="text-gray-200">
              All Risk
            </SelectItem>
            <SelectItem value="high" className="text-rose-400">
              High Risk
            </SelectItem>
            <SelectItem value="medium" className="text-amber-400">
              Medium Risk
            </SelectItem>
            <SelectItem value="low" className="text-emerald-400">
              Low Risk
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div
        data-ocid="student.table"
        className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden"
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {[
                "Student",
                "Department",
                "Year",
                "Attendance",
                "Marks",
                "Risk Score",
                "Risk Level",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-gray-400 text-xs font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((s, i) => (
              <tr
                key={s.id}
                data-ocid={i < 5 ? `student.item.${i + 1}` : undefined}
                className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-900/50 text-indigo-400 flex items-center justify-center font-semibold text-xs">
                      {s.name[0]}
                    </div>
                    <div>
                      <div className="font-medium text-white">{s.name}</div>
                      <div className="text-gray-500 text-xs">{s.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-300">{s.department}</td>
                <td className="px-4 py-3 text-gray-300">
                  Year {s.year.toString()}
                </td>
                <td className="px-4 py-3 text-gray-300">
                  {s.attendancePercentage}%
                </td>
                <td className="px-4 py-3 text-gray-300">
                  {s.internalMarks}/100
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${s.riskCategory === "high" ? "bg-rose-500" : s.riskCategory === "medium" ? "bg-amber-500" : "bg-emerald-500"}`}
                        style={{ width: `${s.dropoutRiskScore}%` }}
                      />
                    </div>
                    <span className="text-white font-medium">
                      {s.dropoutRiskScore}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${riskBadge(s.riskCategory)}`}
                  >
                    {s.riskCategory}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      data-ocid={i === 0 ? "student.edit_button.1" : undefined}
                      onClick={() => openEdit(s)}
                      className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-indigo-900/50 hover:text-indigo-400 text-gray-400 flex items-center justify-center transition-all"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      data-ocid={
                        i === 0 ? "student.delete_button.1" : undefined
                      }
                      onClick={() => setDeleteId(s.id)}
                      className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-rose-900/50 hover:text-rose-400 text-gray-400 flex items-center justify-center transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
          <span className="text-gray-400 text-xs">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              data-ocid="student.pagination_prev"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-40 flex items-center justify-center text-gray-300 transition-all"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              data-ocid="student.pagination_next"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-40 flex items-center justify-center text-gray-300 transition-all"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <F label="Full Name" field="name" />
            <F label="Email" field="email" />
            <F label="Department" field="department" />
            <F label="Year" field="year" type="number" />
            <F
              label="Attendance %"
              field="attendancePercentage"
              type="number"
            />
            <F label="Internal Marks" field="internalMarks" type="number" />
            <F
              label="Assignment Rate %"
              field="assignmentSubmissionRate"
              type="number"
            />
            <F label="Past GPA" field="pastGPA" type="number" />
            <F
              label="Travel Distance (km)"
              field="travelDistanceKm"
              type="number"
            />
            <F
              label="Mental Health Score (1-10)"
              field="mentalHealthScore"
              type="number"
            />
            <div>
              <Label className="text-gray-300 text-xs">Family Income</Label>
              <Select
                value={form.familyIncomeLevel ?? "Medium"}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, familyIncomeLevel: v }))
                }
              >
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  {["Low", "Medium", "High"].map((v) => (
                    <SelectItem key={v} value={v} className="text-gray-200">
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-4 py-2 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
            >
              Add Student
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog
        open={!!editStudent}
        onOpenChange={(o) => !o && setEditStudent(null)}
      >
        <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <F label="Full Name" field="name" />
            <F label="Email" field="email" />
            <F
              label="Attendance %"
              field="attendancePercentage"
              type="number"
            />
            <F label="Internal Marks" field="internalMarks" type="number" />
            <F
              label="Assignment Rate %"
              field="assignmentSubmissionRate"
              type="number"
            />
            <F label="Past GPA" field="pastGPA" type="number" />
            <F
              label="Mental Health Score"
              field="mentalHealthScore"
              type="number"
            />
            <F
              label="Travel Distance (km)"
              field="travelDistanceKm"
              type="number"
            />
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <button
              type="button"
              onClick={() => setEditStudent(null)}
              className="px-4 py-2 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleEdit}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
            >
              Save Changes
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent className="bg-gray-900 border-gray-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Delete Student
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This will permanently remove the student record. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-rose-600 hover:bg-rose-500"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

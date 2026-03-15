import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Student {
    id: string;
    dropoutRiskScore: number;
    internalMarks: number;
    riskCategory: RiskCategory;
    assignmentSubmissionRate: number;
    enrolledDate: bigint;
    name: string;
    familyIncomeLevel: string;
    year: bigint;
    travelDistanceKm: number;
    mentalHealthScore: number;
    isActive: boolean;
    email: string;
    pastGPA: number;
    attendancePercentage: number;
    department: string;
}
export interface Notification {
    id: string;
    studentId: string;
    createdAt: bigint;
    type: NotificationType;
    isRead: boolean;
    message: string;
}
export interface ModelMetrics {
    id: string;
    f1Score: number;
    trainedAt: bigint;
    precision: number;
    trainingSamples: bigint;
    recall: number;
    accuracy: number;
}
export interface CounselingSession {
    id: string;
    status: SessionStatus;
    counselorName: string;
    studentId: string;
    sessionDate: bigint;
    sessionType: SessionType;
    notes: string;
    outcome: string;
}
export interface ProgressEntry {
    id: string;
    studentId: string;
    entryType: ProgressEntryType;
    date: bigint;
    notes: string;
    riskScore: number;
}
export interface UserProfile {
    name: string;
    role: string;
    department: string;
}
export enum NotificationType {
    improvement = "improvement",
    mediumRisk = "mediumRisk",
    highRisk = "highRisk"
}
export enum ProgressEntryType {
    academicImprovement = "academicImprovement",
    counseling = "counseling",
    riskUpdate = "riskUpdate"
}
export enum RiskCategory {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum SessionStatus {
    scheduled = "scheduled",
    cancelled = "cancelled",
    completed = "completed"
}
export enum SessionType {
    academic = "academic",
    parent_engagement = "parent_engagement",
    mental_health = "mental_health",
    financial = "financial"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProgressEntry(entry: ProgressEntry): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCounselingSession(session: CounselingSession): Promise<void>;
    createStudent(student: Student): Promise<void>;
    deleteStudent(id: string): Promise<void>;
    getAnalyticsSummary(): Promise<{
        lowRiskCount: bigint;
        totalStudents: bigint;
        mediumRiskCount: bigint;
        highRiskCount: bigint;
    }>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCounselingSessionsForStudent(studentId: string): Promise<Array<CounselingSession>>;
    getModelMetrics(): Promise<ModelMetrics | null>;
    getNotificationsForStudent(studentId: string): Promise<Array<Notification>>;
    getProgressForStudent(studentId: string): Promise<Array<ProgressEntry>>;
    getStudent(id: string): Promise<Student>;
    getStudentsByDepartment(department: string): Promise<Array<Student>>;
    getStudentsByRiskCategory(category: RiskCategory): Promise<Array<Student>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markNotificationAsRead(id: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveModelMetrics(metrics: ModelMetrics): Promise<void>;
    searchStudentsById(id: string): Promise<Student>;
    searchStudentsByName(name: string): Promise<Array<Student>>;
    updateRiskScore(studentId: string): Promise<void>;
    updateStudent(id: string, updatedStudent: Student): Promise<void>;
}

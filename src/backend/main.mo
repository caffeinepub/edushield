import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types & Enums
  type RiskCategory = { #low; #medium; #high };
  type SessionType = { #academic; #financial; #mental_health; #parent_engagement };
  type SessionStatus = { #scheduled; #completed; #cancelled };
  type NotificationType = { #highRisk; #mediumRisk; #improvement };
  type ProgressEntryType = { #riskUpdate; #counseling; #academicImprovement };

  type Student = {
    id : Text;
    name : Text;
    email : Text;
    department : Text;
    year : Nat;
    attendancePercentage : Float;
    internalMarks : Float;
    assignmentSubmissionRate : Float;
    familyIncomeLevel : Text;
    travelDistanceKm : Float;
    mentalHealthScore : Float;
    pastGPA : Float;
    dropoutRiskScore : Float;
    riskCategory : RiskCategory;
    enrolledDate : Int;
    isActive : Bool;
  };

  type CounselingSession = {
    id : Text;
    studentId : Text;
    counselorName : Text;
    sessionDate : Int;
    notes : Text;
    sessionType : SessionType;
    status : SessionStatus;
    outcome : Text;
  };

  type Notification = {
    id : Text;
    studentId : Text;
    message : Text;
    type_ : NotificationType;
    createdAt : Int;
    isRead : Bool;
  };

  type AuditLog = {
    id : Text;
    action : Text;
    performedBy : Text;
    target : Text;
    timestamp : Int;
    details : Text;
  };

  type ModelMetrics = {
    id : Text;
    trainedAt : Int;
    accuracy : Float;
    precision : Float;
    recall : Float;
    f1Score : Float;
    trainingSamples : Nat;
  };

  type ProgressEntry = {
    id : Text;
    studentId : Text;
    date : Int;
    riskScore : Float;
    notes : Text;
    entryType : ProgressEntryType;
  };

  public type UserProfile = {
    name : Text;
    role : Text; // "Admin", "Faculty", or "Counselor"
    department : Text;
  };

  module Student {
    public func compare(student1 : Student, student2 : Student) : Order.Order {
      compareById(student1, student2);
    };
    public func compareById(student1 : Student, student2 : Student) : Order.Order {
      Text.compare(student1.id, student2.id);
    };
    public func compareByName(student1 : Student, student2 : Student) : Order.Order {
      Text.compare(student1.name, student2.name);
    };
    public func compareByRiskScore(student1 : Student, student2 : Student) : Order.Order {
      Float.compare(student1.dropoutRiskScore, student2.dropoutRiskScore);
    };
  };

  module CounselingSession {
    public func compare(session1 : CounselingSession, session2 : CounselingSession) : Order.Order {
      compareById(session1, session2);
    };
    public func compareById(session1 : CounselingSession, session2 : CounselingSession) : Order.Order {
      Text.compare(session1.id, session2.id);
    };
    public func compareByStudentId(session1 : CounselingSession, session2 : CounselingSession) : Order.Order {
      Text.compare(session1.studentId, session2.studentId);
    };
  };

  module Notification {
    public func compare(notification1 : Notification, notification2 : Notification) : Order.Order {
      compareByStudentId(notification1, notification2);
    };
    public func compareById(notification1 : Notification, notification2 : Notification) : Order.Order {
      Text.compare(notification1.id, notification2.id);
    };
    public func compareByStudentId(notification1 : Notification, notification2 : Notification) : Order.Order {
      Text.compare(notification1.studentId, notification2.studentId);
    };
  };

  module AuditLog {
    public func compare(log1 : AuditLog, log2 : AuditLog) : Order.Order {
      compareByTime(log1, log2);
    };
    public func compareByTime(log1 : AuditLog, log2 : AuditLog) : Order.Order {
      Int.compare(log1.timestamp, log2.timestamp);
    };
  };

  module ProgressEntry {
    public func compare(entry1 : ProgressEntry, entry2 : ProgressEntry) : Order.Order {
      compareByDate(entry1, entry2);
    };
    public func compareByDate(entry1 : ProgressEntry, entry2 : ProgressEntry) : Order.Order {
      Int.compare(entry1.date, entry2.date);
    };
  };

  // State
  let students = Map.empty<Text, Student>();
  let counselingSessions = Map.empty<Text, CounselingSession>();
  let notifications = Map.empty<Text, Notification>();
  let auditLogs = Map.empty<Text, AuditLog>();
  let progressEntries = Map.empty<Text, ProgressEntry>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var modelMetrics : ?ModelMetrics = null;

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Student CRUD
  public shared ({ caller }) func createStudent(student : Student) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create students");
    };
    if (students.containsKey(student.id)) {
      Runtime.trap("Student ID already exists");
    };
    students.add(student.id, student);
    logAction("CREATE_STUDENT", caller, student.id, "Created student");
  };

  public query ({ caller }) func getStudent(id : Text) : async Student {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view student data");
    };
    switch (students.get(id)) {
      case (null) { Runtime.trap("Student not found") };
      case (?student) { student };
    };
  };

  public shared ({ caller }) func updateStudent(id : Text, updatedStudent : Student) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update students");
    };
    switch (students.get(id)) {
      case (null) { Runtime.trap("Student not found") };
      case (_) {
        students.add(id, updatedStudent);
        logAction("UPDATE_STUDENT", caller, id, "Updated student");
      };
    };
  };

  public shared ({ caller }) func deleteStudent(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete students");
    };
    switch (students.get(id)) {
      case (null) { Runtime.trap("Student not found") };
      case (_) {
        students.remove(id);
        logAction("DELETE_STUDENT", caller, id, "Deleted student");
      };
    };
  };

  // Filtering & Search
  public query ({ caller }) func getStudentsByRiskCategory(category : RiskCategory) : async [Student] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view student data");
    };
    students.values().toArray().filter(
      func(s) { s.riskCategory == category }
    );
  };

  public query ({ caller }) func getStudentsByDepartment(department : Text) : async [Student] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view student data");
    };
    students.values().toArray().filter(
      func(s) { Text.compare(s.department, department) == #equal }
    );
  };

  public query ({ caller }) func searchStudentsByName(name : Text) : async [Student] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can search students");
    };
    students.values().toArray().filter(
      func(s) { s.name.contains(#text name) }
    );
  };

  public query ({ caller }) func searchStudentsById(id : Text) : async Student {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can search students");
    };
    switch (students.get(id)) {
      case (null) { Runtime.trap("Student not found") };
      case (?student) { student };
    };
  };

  // Counseling Sessions
  public shared ({ caller }) func createCounselingSession(session : CounselingSession) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create counseling sessions");
    };
    if (counselingSessions.containsKey(session.id)) {
      Runtime.trap("Session ID already exists");
    };
    counselingSessions.add(session.id, session);
    logAction("CREATE_SESSION", caller, session.studentId, "Created counseling session");
  };

  public query ({ caller }) func getCounselingSessionsForStudent(studentId : Text) : async [CounselingSession] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view counseling sessions");
    };
    counselingSessions.values().toArray().filter(
      func(s) { Text.compare(s.studentId, studentId) == #equal }
    );
  };

  // Notifications
  public query ({ caller }) func getNotificationsForStudent(studentId : Text) : async [Notification] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view notifications");
    };
    notifications.values().toArray().filter(
      func(n) { Text.compare(n.studentId, studentId) == #equal }
    );
  };

  public shared ({ caller }) func markNotificationAsRead(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark notifications as read");
    };
    switch (notifications.get(id)) {
      case (null) { Runtime.trap("Notification not found") };
      case (?notification) {
        let updated = { notification with isRead = true };
        notifications.add(id, updated);
      };
    };
  };

  // Model Metrics
  public shared ({ caller }) func saveModelMetrics(metrics : ModelMetrics) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can save model metrics");
    };
    modelMetrics := ?metrics;
  };

  public query ({ caller }) func getModelMetrics() : async ?ModelMetrics {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view model metrics");
    };
    modelMetrics;
  };

  // Progress Entries
  public shared ({ caller }) func addProgressEntry(entry : ProgressEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add progress entries");
    };
    progressEntries.add(entry.id, entry);
  };

  public query ({ caller }) func getProgressForStudent(studentId : Text) : async [ProgressEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress entries");
    };
    progressEntries.values().toArray().filter(
      func(e) { Text.compare(e.studentId, studentId) == #equal }
    );
  };

  // Risk Score Calculation
  public shared ({ caller }) func updateRiskScore(studentId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update risk scores");
    };
    let student = switch (students.get(studentId)) {
      case (null) { Runtime.trap("Student not found") };
      case (?student) { student };
    };

    let riskScore = calculateRiskScore(
      student.attendancePercentage,
      student.internalMarks,
      student.assignmentSubmissionRate,
      student.mentalHealthScore
    );

    let riskCategory = if (riskScore < 33) {
      #low;
    } else if (riskScore < 66) {
      #medium;
    } else {
      #high;
    };

    let updatedStudent = { student with dropoutRiskScore = riskScore; riskCategory };

    students.add(studentId, updatedStudent);
    logAction("UPDATE_RISK_SCORE", caller, studentId, "Updated risk score");
  };

  func calculateRiskScore(attendance : Float, marks : Float, assignments : Float, mentalHealth : Float) : Float {
    (attendance * 0.3) + (marks * 0.25) + (assignments * 0.2) + (mentalHealth * 0.15);
  };

  // Analytics Summary
  public query ({ caller }) func getAnalyticsSummary() : async {
    totalStudents : Nat;
    highRiskCount : Nat;
    mediumRiskCount : Nat;
    lowRiskCount : Nat;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view analytics");
    };
    let values = students.values().toArray();
    let total = values.size();
    let high = values.filter(func(s) { s.riskCategory == #high }).size();
    let medium = values.filter(func(s) { s.riskCategory == #medium }).size();
    let low = values.filter(func(s) { s.riskCategory == #low }).size();

    {
      totalStudents = total;
      highRiskCount = high;
      mediumRiskCount = medium;
      lowRiskCount = low;
    };
  };

  // Audit Logging
  func logAction(action : Text, performedBy : Principal, target : Text, details : Text) {
    let log = {
      id = Time.now().toText();
      action;
      performedBy = performedBy.toText();
      target;
      timestamp = Time.now();
      details;
    };
    auditLogs.add(log.id, log);
  };
};

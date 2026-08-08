function showMessage(message, type = "info", containerId = "message") {
  const messageEl = document.getElementById(containerId);
  if (!messageEl) return;
  messageEl.textContent = message;
  messageEl.style.color = type === "error" ? "#FF6B6B" : "#9EE5FF";
}

function clearMessage(containerId = "message") {
  const messageEl = document.getElementById(containerId);
  if (messageEl) {
    messageEl.textContent = "";
  }
}

function normalizeRole(role) {
  return String(role || "").toUpperCase();
}

function getSeededUsers() {
  const seededUsers = {
    "NS-2603": { userId: "NS-2603", name: "N Satish Kumar", role: "ADMIN", mobile: "9014174623", status: "ACTIVE" },
    "NS-2605": { userId: "NS-2605", name: "Tejasri B", role: "ADMIN", mobile: "9704239080", email: "tejasree3124@gmail.com", status: "ACTIVE" },
    "NS-2604": { userId: "NS-2604", name: "K Harini", role: "MANAGER", mobile: "6281360862", status: "ACTIVE" },
    "NS-2607": { userId: "NS-2607", name: "C Ajay Kumar", role: "MANAGER", mobile: "9392113523", status: "ACTIVE" },
    "NS-2601": { userId: "NS-2601", name: "K Narendra", role: "EMPLOYEE", mobile: "6309435467", status: "ACTIVE" },
    "NS-2609": { userId: "NS-2609", name: "Y Naveen Kumar", role: "EMPLOYEE", mobile: "6281435742", status: "ACTIVE" },
    "NS-2611": { userId: "NS-2611", name: "I Mani Sankar", role: "EMPLOYEE", mobile: "8328257391", status: "ACTIVE" },
    "ALPHA": { userId: "ALPHA", name: "Alpha Student", role: "STUDENT", email: "alpha@nscompiler.com", mobile: "+91 90000 10004", status: "ACTIVE", joiningDate: "2026-04-01" }
  };
  getManagedStudents().filter(Boolean).forEach(student => {
    if (student.userId) seededUsers[student.userId] = student;
  });
  getManagedStaff().filter(Boolean).forEach(staff => {
    if (staff.userId) seededUsers[staff.userId] = staff;
  });
  return seededUsers;
}

const managedStudentsStorageKey = "ns_managed_students";
const employeeOverridesStorageKey = "ns_employee_overrides";
const managedStaffStorageKey = "ns_managed_staff";
const coreStaffIds = ["NS-2601", "NS-2603", "NS-2604", "NS-2605", "NS-2607", "NS-2609", "NS-2611"];
const serviceRequestsStorageKey = "ns_service_requests";
const assignedTasksStorageKey = "ns_assigned_tasks";

function readLocalCollection(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function createServiceRequest(request) {
  const requests = readLocalCollection(serviceRequestsStorageKey);
  const savedRequest = {
    id: `REQ-${Date.now()}`,
    type: String(request.type || "General Request"),
    name: String(request.name || "").trim(),
    email: String(request.email || "").trim(),
    mobile: String(request.mobile || "").trim(),
    details: String(request.details || "").trim(),
    status: "NEW",
    createdAt: new Date().toISOString()
  };
  requests.unshift(savedRequest);
  localStorage.setItem(serviceRequestsStorageKey, JSON.stringify(requests));
  return savedRequest;
}

function getServiceRequests() {
  return readLocalCollection(serviceRequestsStorageKey);
}

function updateServiceRequest(requestId, status) {
  const requests = getServiceRequests().map(request => request.id === requestId ? { ...request, status } : request);
  localStorage.setItem(serviceRequestsStorageKey, JSON.stringify(requests));
  return requests;
}

function createAssignedTask(task) {
  const tasks = readLocalCollection(assignedTasksStorageKey);
  const savedTask = {
    id: `TASK-${Date.now()}`,
    title: String(task.title || "").trim(),
    details: String(task.details || "").trim(),
    assignedTo: String(task.assignedTo || "").trim().toUpperCase(),
    assignedBy: String(task.assignedBy || "").trim().toUpperCase(),
    requestId: task.requestId || "",
    status: "ASSIGNED",
    createdAt: new Date().toISOString()
  };
  if (!savedTask.title || !savedTask.details || !savedTask.assignedTo) throw new Error("Task title, details, and assigned UID are required.");
  tasks.unshift(savedTask);
  localStorage.setItem(assignedTasksStorageKey, JSON.stringify(tasks));
  return savedTask;
}

function getAssignedTasks(userId = "") {
  const normalizedId = String(userId).trim().toUpperCase();
  return readLocalCollection(assignedTasksStorageKey).filter(task => !normalizedId || task.assignedTo === normalizedId);
}

function updateAssignedTaskStatus(taskId, status) {
  const tasks = readLocalCollection(assignedTasksStorageKey).map(task => task.id === taskId ? { ...task, status } : task);
  localStorage.setItem(assignedTasksStorageKey, JSON.stringify(tasks));
  return tasks;
}

function getManagedStaff() {
  try {
    const staff = JSON.parse(localStorage.getItem(managedStaffStorageKey) || "[]");
    return Array.isArray(staff) ? staff.filter(Boolean) : [];
  } catch (error) {
    return [];
  }
}

function addManagedStaff(staff) {
  const userId = String(staff.userId || "").trim().toUpperCase();
  const password = String(staff.password || "").trim();
  const name = String(staff.name || "").trim();
  const role = normalizeRole(staff.role || "EMPLOYEE");
  if (!userId || !password || !name || !role) throw new Error("ID, name, password, and role are required.");
  if (getSeededUsers()[userId] || getManagedStaff().some(item => item.userId === userId)) throw new Error("That User ID already exists.");
  const newStaff = {
    userId, password, name, role,
    email: String(staff.email || "").trim(),
    mobile: String(staff.mobile || "").trim(),
    joiningDate: staff.joiningDate || new Date().toISOString().slice(0, 10),
    status: String(staff.status || "ACTIVE").toUpperCase()
  };
  const staffList = [...getManagedStaff(), newStaff];
  localStorage.setItem(managedStaffStorageKey, JSON.stringify(staffList));
  return newStaff;
}

function updateManagedStaff(userId, changes) {
  const normalizedId = String(userId || "").trim().toUpperCase();
  const staffList = getManagedStaff();
  const index = staffList.findIndex(staff => staff.userId === normalizedId);
  if (index < 0) throw new Error("Managed staff member not found.");
  staffList[index] = { ...staffList[index], ...changes, userId: normalizedId, role: normalizeRole(changes.role || staffList[index].role) };
  localStorage.setItem(managedStaffStorageKey, JSON.stringify(staffList));
  return staffList[index];
}

function deleteManagedStaff(userId) {
  const normalizedId = String(userId || "").trim().toUpperCase();
  if (coreStaffIds.includes(normalizedId)) throw new Error("Core staff accounts cannot be deleted.");
  const staffList = getManagedStaff();
  localStorage.setItem(managedStaffStorageKey, JSON.stringify(staffList.filter(staff => staff.userId !== normalizedId)));
}

function getStaffDirectory() {
  const seededStaff = [
    { userId: "NS-2604", name: "K Harini", role: "MANAGER", mobile: "6281360862", status: "ACTIVE", joiningDate: "2026-01-05" },
    { userId: "NS-2607", name: "C Ajay Kumar", role: "MANAGER", mobile: "9392113523", status: "ACTIVE", joiningDate: "2026-01-08" },
    ...getEmployeeDirectory()
  ];
  const managed = getManagedStaff();
  return [...seededStaff, ...managed.filter(staff => !seededStaff.some(item => item.userId === staff.userId))];
}

function getAssignableDirectory() {
  const admins = [
    { userId: "NS-2603", name: "N Satish Kumar", role: "ADMIN", status: "ACTIVE" },
    { userId: "NS-2605", name: "Tejasri B", role: "ADMIN", status: "ACTIVE" }
  ];
  return [...admins, ...getStaffDirectory()];
}

function getEmployeeOverrides() {
  try {
    const overrides = JSON.parse(localStorage.getItem(employeeOverridesStorageKey) || "{}");
    return overrides && typeof overrides === "object" ? overrides : {};
  } catch (error) {
    return {};
  }
}

function getEmployeeDirectory() {
  const users = getSeededUsersWithoutManagedStudents();
  const employees = [
    { userId: "NS-2601", name: "K Narendra", role: "EMPLOYEE", mobile: "6309435467", status: "ACTIVE", joiningDate: "2026-01-10" },
    { userId: "NS-2609", name: "Y Naveen Kumar", role: "EMPLOYEE", mobile: "6281435742", status: "ACTIVE", joiningDate: "2026-02-01" },
    { userId: "NS-2611", name: "I Mani Sankar", role: "EMPLOYEE", mobile: "8328257391", status: "ACTIVE", joiningDate: "2026-02-15" }
  ];
  const overrides = getEmployeeOverrides();
  return employees.filter(employee => users[employee.userId]).map(employee => ({ ...employee, ...(overrides[employee.userId] || {}) }));
}

function updateEmployee(userId, changes) {
  const normalizedId = String(userId || "").trim().toUpperCase();
  const employee = getEmployeeDirectory().find(item => item.userId === normalizedId);
  if (!employee) throw new Error("Employee not found.");
  const overrides = getEmployeeOverrides();
  overrides[normalizedId] = {
    name: String(changes.name || employee.name).trim(),
    email: String(changes.email || "").trim(),
    mobile: String(changes.mobile || employee.mobile).trim(),
    status: String(changes.status || employee.status).trim().toUpperCase(),
    joiningDate: changes.joiningDate || employee.joiningDate
  };
  localStorage.setItem(employeeOverridesStorageKey, JSON.stringify(overrides));
  return { ...employee, ...overrides[normalizedId] };
}

function getManagedStudents() {
  try {
    const storedStudents = JSON.parse(localStorage.getItem(managedStudentsStorageKey) || "[]");
    return Array.isArray(storedStudents) ? storedStudents.filter(Boolean) : [];
  } catch (error) {
    return [];
  }
}

function saveManagedStudents(students) {
  localStorage.setItem(managedStudentsStorageKey, JSON.stringify(students));
  return students;
}

function addManagedStudent(student) {
  const students = getManagedStudents();
  const userId = String(student.userId || "").trim().toUpperCase();
  if (!userId || !student.password || !student.name) {
    throw new Error("Student ID, name, and password are required.");
  }
  if (getSeededUsersWithoutManagedStudents()[userId] || students.some(item => item && item.userId === userId)) {
    throw new Error("That User ID already exists.");
  }
  const newStudent = {
    userId,
    name: String(student.name).trim(),
    password: String(student.password).trim(),
    email: String(student.email || "").trim(),
    mobile: String(student.mobile || "").trim(),
    joiningDate: student.joiningDate || new Date().toISOString().slice(0, 10),
    role: "STUDENT",
    status: "ACTIVE"
  };
  students.push(newStudent);
  saveManagedStudents(students);
  return newStudent;
}

function deleteManagedStudent(userId) {
  const normalizedId = String(userId || "").trim().toUpperCase();
  const students = getManagedStudents();
  const remaining = students.filter(student => student.userId !== normalizedId);
  saveManagedStudents(remaining);
  return remaining.length !== students.length;
}

function getSeededUsersWithoutManagedStudents() {
  return {
    "NS-2603": true, "NS-2605": true, "NS-2604": true, "NS-2607": true,
    "NS-2601": true, "NS-2609": true, "NS-2611": true, "ALPHA": true
  };
}

function getAllStudents() {
  return [getSeededUsers().ALPHA].filter(Boolean).concat(getManagedStudents());
}

function getDemoUser(userId, password) {
  const normalizedId = String(userId || "").trim().toUpperCase();
  if (!normalizedId || !password) return null;

  const seededUser = getSeededUsers()[normalizedId];
  if (!seededUser) return null;

  const passwordMap = {
    "NS-2603": "Nsatish@8",
    "NS-2605": "pooja@33",
    "NS-2604": "Tharun@11",
    "NS-2607": "aj@1819",
    "NS-2601": "Ns@01",
    "NS-2609": "ynk@09",
    "NS-2611": "ims@11",
    "ALPHA": "Alpha@5"
  };

  if (seededUser.password) {
    return password === seededUser.password ? seededUser : null;
  }

  return password === passwordMap[normalizedId] ? seededUser : null;
}

async function loginUser(userId, password) {
  return apiRequest("/api/auth/login", "POST", { userId, password }, false);
}

async function forgotPassword(mobile) {
  return apiRequest("/api/auth/forgot-password", "POST", { mobile }, false);
}

async function resetPassword(body) {
  return apiRequest("/api/auth/reset-password", "POST", body, false);
}

function saveCurrentUser(session) {
  const normalizedRole = normalizeRole(session?.role || "");
  const userPayload = {
    ...session,
    role: normalizedRole,
    userId: session?.userId || session?.user?.userId || session?.username || ""
  };
  saveUserSession(userPayload);
  return userPayload;
}

function persistDemoSession(user, token = "demo-jwt-token") {
  const normalizedUser = {
    ...user,
    role: normalizeRole(user?.role || ""),
    userId: user?.userId || user?.id || ""
  };
  localStorage.setItem("ns_auth_token", token);
  localStorage.setItem("ns_current_user", JSON.stringify(normalizedUser));
  localStorage.setItem("nscompiler_token", token);
  localStorage.setItem("nscompiler_user", JSON.stringify(normalizedUser));
  localStorage.setItem("nscompiler_role", normalizedUser.role);
  return normalizedUser;
}

async function authenticateUser(userId, password, contextRole = "") {
  const cleanUserId = String(userId || "").trim();
  const cleanPassword = String(password || "").trim();

  if (!cleanUserId || !cleanPassword) {
    throw new Error("Please enter both User ID and Password.");
  }

  try {
    const response = await loginUser(cleanUserId, cleanPassword);
    const resolvedUser = response?.user || response;
    const user = {
      ...(resolvedUser || {}),
      userId: resolvedUser?.userId || cleanUserId,
      role: normalizeRole(resolvedUser?.role || contextRole || "")
    };
    const token = response?.token || "demo-jwt-token";
    saveCurrentUser(user);
    persistDemoSession(user, token);
    return user;
  } catch (error) {
    const demoUser = getDemoUser(cleanUserId, cleanPassword);
    if (demoUser) {
      const user = {
        ...demoUser,
        role: normalizeRole(demoUser.role || contextRole || "")
      };
      persistDemoSession(user, "demo-jwt-token");
      return user;
    }
    throw error;
  }
}

function getProfile() {
  return apiRequest("/api/users/profile", "GET", null, true);
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function getDashboardPathForUser(user = {}) {
  const role = normalizeRole(user?.role || "");
  const userId = String(user?.userId || "").trim().toUpperCase();

  if (role === "ADMIN") return "admin/dashboard.html";
  if (role === "MANAGER") return "manager/dashboard.html";
  if (role === "EMPLOYEE" || role === "TEAM_LEAD" || role === "TL") return "employee/dashboard.html";
  return "student/dashboard.html";
}

function getProfilePathForUser(user = {}) {
  const role = normalizeRole(user?.role || "");
  const userId = String(user?.userId || "").trim().toUpperCase();

  if (role === "ADMIN") {
    if (userId === "NS-2605") return "admin/profile-2605.html";
    return "admin/profile-2603.html";
  }
  if (role === "MANAGER") {
    if (userId === "NS-2604") return "manager/profile-2604.html";
    if (userId === "NS-2607") return "manager/profile-2607.html";
    return "manager/profile.html";
  }
  if (role === "EMPLOYEE") {
    if (userId === "NS-2601") return "employee/profile-2601.html";
    if (userId === "NS-2609") return "employee/profile-2609.html";
    if (userId === "NS-2611") return "employee/profile-2611.html";
    return "employee/profile.html";
  }
  return "student/profile.html";
}

window.authenticateUser = authenticateUser;
window.getDashboardPathForUser = getDashboardPathForUser;
window.getProfilePathForUser = getProfilePathForUser;
window.getManagedStudents = getManagedStudents;
window.addManagedStudent = addManagedStudent;
window.deleteManagedStudent = deleteManagedStudent;
window.getAllStudents = getAllStudents;
window.getEmployeeDirectory = getEmployeeDirectory;
window.updateEmployee = updateEmployee;
window.getManagedStaff = getManagedStaff;
window.addManagedStaff = addManagedStaff;
window.updateManagedStaff = updateManagedStaff;
window.deleteManagedStaff = deleteManagedStaff;
window.getStaffDirectory = getStaffDirectory;
window.getAssignableDirectory = getAssignableDirectory;
window.coreStaffIds = coreStaffIds;
window.createServiceRequest = createServiceRequest;
window.getServiceRequests = getServiceRequests;
window.updateServiceRequest = updateServiceRequest;
window.createAssignedTask = createAssignedTask;
window.getAssignedTasks = getAssignedTasks;
window.updateAssignedTaskStatus = updateAssignedTaskStatus;

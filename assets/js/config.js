const apiBaseUrl = ""; // set your Render backend URL here, for example: "https://your-backend.onrender.com"
const authTokenKey = "nscompiler_token";
const authUserKey = "nscompiler_user";
const authRoleKey = "nscompiler_role";

function getAuthHeaders() {
  const token = localStorage.getItem(authTokenKey);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function saveUserSession({ token, userId, name, role }) {
  localStorage.setItem(authTokenKey, token);
  localStorage.setItem(authUserKey, JSON.stringify({ userId, name, role }));
  localStorage.setItem(authRoleKey, role);
}

function clearUserSession() {
  localStorage.removeItem(authTokenKey);
  localStorage.removeItem(authUserKey);
  localStorage.removeItem(authRoleKey);
}

function getCurrentUser() {
  const user = localStorage.getItem(authUserKey);
  return user ? JSON.parse(user) : null;
}

function getCurrentRole() {
  return localStorage.getItem(authRoleKey);
}

function getRelativeLoginPath() {
  const depth = Math.max(0, window.location.pathname.split("/").filter(Boolean).length - 1);
  return "../".repeat(depth) + "login.html";
}

function requireAuth(allowedRoles = []) {
  const user = getCurrentUser();
  if (!user || !user.role) {
    window.location.href = getRelativeLoginPath();
    return null;
  }
  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    window.location.href = getRelativeLoginPath();
    return null;
  }
  return user;
}

function logout() {
  clearUserSession();
  window.location.href = getRelativeLoginPath();
}

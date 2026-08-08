if (typeof requireAuth === "function") {
  requireAuth();
}

const storedUser = localStorage.getItem("ns_current_user") || localStorage.getItem("nscompiler_user");
const fallbackName = localStorage.getItem("name");
let userName = fallbackName || "Learner";

if (storedUser) {
  try {
    const parsedUser = typeof storedUser === "string" ? JSON.parse(storedUser) : storedUser;
    if (parsedUser && parsedUser.name) {
      userName = parsedUser.name;
    }
  } catch (err) {
    // ignore parse errors and use fallback name
  }
}

const welcomeEl = document.getElementById("welcome");
if (welcomeEl) {
  welcomeEl.textContent = `Welcome, ${userName}`;
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function(event) {
    event.preventDefault();
    localStorage.removeItem("ns_auth_token");
    localStorage.removeItem("ns_current_user");
    localStorage.removeItem("nscompiler_token");
    localStorage.removeItem("nscompiler_user");
    localStorage.removeItem("nscompiler_role");
    localStorage.removeItem("name");
    window.location.href = "../login.html";
  });
}

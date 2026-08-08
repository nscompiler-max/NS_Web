document.addEventListener("DOMContentLoaded", function() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const userId = document.getElementById("userId").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!userId || !password) {
      showMessage("Please enter both User ID and Password.", "error");
      return;
    }

    try {
      showMessage("Logging in...");
      const user = await authenticateUser(userId, password);
      window.location.href = getDashboardPathForUser(user);
    } catch (error) {
      showMessage(error.message || "Login failed. Please check your credentials.", "error");
    }
  });
});

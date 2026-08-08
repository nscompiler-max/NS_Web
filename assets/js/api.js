async function apiRequest(path, method = "GET", data = null, useAuth = true) {
  if (!apiBaseUrl) {
    const stubAuth = {
      "NS-2603": { userId: "NS-2603", name: "N Satish Kumar", role: "ADMIN" },
      "NS-2605": { userId: "NS-2605", name: "Tejasri B", role: "ADMIN" },
      "NS-2604": { userId: "NS-2604", name: "K Harini", role: "MANAGER" },
      "NS-2607": { userId: "NS-2607", name: "C Ajay Kumar", role: "MANAGER" },
      "NS-2601": { userId: "NS-2601", name: "K Narendra", role: "EMPLOYEE" },
      "NS-2609": { userId: "NS-2609", name: "Y Naveen Kumar", role: "EMPLOYEE" },
      "NS-2611": { userId: "NS-2611", name: "I Mani Sankar", role: "EMPLOYEE" },
      "STD-1001": { userId: "STD-1001", name: "Student 1", role: "STUDENT" },
      "STD-1002": { userId: "STD-1002", name: "Student 2", role: "STUDENT" },
      "STD-1003": { userId: "STD-1003", name: "Student 3", role: "STUDENT" }
    };

    const stubData = {
      "/api/auth/forgot-password": { message: "OTP sent to the registered mobile number." },
      "/api/auth/reset-password": { message: "Password reset successful." },
      "/api/users/profile": {
        userId: "STD-1001",
        name: "Student 1",
        email: "student1@nscompiler.com",
        mobile: "+91 90000 10001",
        role: "STUDENT"
      },
      "/users": [
        { userId: "NS-2603", name: "N Satish Kumar", role: "ADMIN", joiningDate: "2026-01-01", status: "ACTIVE" },
        { userId: "NS-2605", name: "Tejasri B", role: "ADMIN", joiningDate: "2026-01-02", status: "ACTIVE" },
        { userId: "NS-2604", name: "K Harini", role: "MANAGER", joiningDate: "2026-01-05", status: "ACTIVE" },
        { userId: "NS-2607", name: "C Ajay Kumar", role: "MANAGER", joiningDate: "2026-01-08", status: "ACTIVE" },
        { userId: "NS-2601", name: "K Narendra", role: "EMPLOYEE", joiningDate: "2026-01-10", status: "ACTIVE" },
        { userId: "NS-2609", name: "Y Naveen Kumar", role: "EMPLOYEE", joiningDate: "2026-02-01", status: "ACTIVE" },
        { userId: "NS-2611", name: "I Mani Sankar", role: "EMPLOYEE", joiningDate: "2026-02-15", status: "ACTIVE" },
        { userId: "STD-1001", name: "Student 1", role: "STUDENT", joiningDate: "2026-03-01", status: "ACTIVE" },
        { userId: "STD-1002", name: "Student 2", role: "STUDENT", joiningDate: "2026-03-08", status: "ACTIVE" },
        { userId: "STD-1003", name: "Student 3", role: "STUDENT", joiningDate: "2026-03-15", status: "ACTIVE" }
      ],
      "/api/courses": [
        { id: 1, title: "Frontend Development", description: "Build modern web interfaces.", progress: "60%", instructor: "A. Raj" },
        { id: 2, title: "Java Full Stack", description: "Java, Spring Boot, and database systems.", progress: "35%", instructor: "P. Devi" },
        { id: 3, title: "Python Full Stack", description: "Flask, Django, and REST APIs.", progress: "20%", instructor: "R. Kumar" },
        { id: 4, title: "Data Structures & Algorithms", description: "Core algorithms and problem solving.", progress: "0%", instructor: "M. Sharma" },
        { id: 5, title: "Node.js & Express", description: "Backend JS and REST API development.", progress: "10%", instructor: "S. Gupta" },
        { id: 6, title: "React.js Advanced", description: "State management and performance.", progress: "25%", instructor: "L. Fernandes" },
        { id: 7, title: "DevOps Basics", description: "CI/CD, Docker and basic AWS.", progress: "5%", instructor: "P. Menon" },
        { id: 8, title: "Database Systems", description: "SQL and NoSQL fundamentals.", progress: "15%", instructor: "R. Iyer" },
        { id: 9, title: "Machine Learning Intro", description: "Supervised and unsupervised learning.", progress: "0%", instructor: "A. Verma" },
        { id: 10, title: "Embedded Systems", description: "Firmware and microcontrollers.", progress: "40%", instructor: "V. Rao" },
        { id: 11, title: "VLSI Fundamentals", description: "Digital design and verification.", progress: "30%", instructor: "D. Singh" },
        { id: 12, title: "Cloud Architecture", description: "Designing scalable cloud systems.", progress: "12%", instructor: "K. Nair" },
        { id: 13, title: "Security Basics", description: "App security fundamentals.", progress: "0%", instructor: "N. Patel" },
        { id: 14, title: "Python for Data", description: "Pandas, NumPy and visualization.", progress: "18%", instructor: "R. Kumar" },
        { id: 15, title: "Java Advanced", description: "Concurrency and JVM internals.", progress: "22%", instructor: "S. Kumar" },
        { id: 16, title: "Full Stack Project", description: "Capstone project course.", progress: "0%", instructor: "Course Team" }
      ],
      "/courses": [
        { id: 1, title: "Frontend Development", description: "Build modern web interfaces.", progress: "60%", instructor: "A. Raj" },
        { id: 2, title: "Java Full Stack", description: "Java, Spring Boot, and database systems.", progress: "35%", instructor: "P. Devi" },
        { id: 3, title: "Python Full Stack", description: "Flask, Django, and REST APIs.", progress: "20%", instructor: "R. Kumar" },
        { id: 4, title: "Data Structures & Algorithms", description: "Core algorithms and problem solving.", progress: "0%", instructor: "M. Sharma" },
        { id: 5, title: "Node.js & Express", description: "Backend JS and REST API development.", progress: "10%", instructor: "S. Gupta" },
        { id: 6, title: "React.js Advanced", description: "State management and performance.", progress: "25%", instructor: "L. Fernandes" },
        { id: 7, title: "DevOps Basics", description: "CI/CD, Docker and basic AWS.", progress: "5%", instructor: "P. Menon" },
        { id: 8, title: "Database Systems", description: "SQL and NoSQL fundamentals.", progress: "15%", instructor: "R. Iyer" },
        { id: 9, title: "Machine Learning Intro", description: "Supervised and unsupervised learning.", progress: "0%", instructor: "A. Verma" },
        { id: 10, title: "Embedded Systems", description: "Firmware and microcontrollers.", progress: "40%", instructor: "V. Rao" },
        { id: 11, title: "VLSI Fundamentals", description: "Digital design and verification.", progress: "30%", instructor: "D. Singh" },
        { id: 12, title: "Cloud Architecture", description: "Designing scalable cloud systems.", progress: "12%", instructor: "K. Nair" },
        { id: 13, title: "Security Basics", description: "App security fundamentals.", progress: "0%", instructor: "N. Patel" },
        { id: 14, title: "Python for Data", description: "Pandas, NumPy and visualization.", progress: "18%", instructor: "R. Kumar" },
        { id: 15, title: "Java Advanced", description: "Concurrency and JVM internals.", progress: "22%", instructor: "S. Kumar" },
        { id: 16, title: "Full Stack Project", description: "Capstone project course.", progress: "0%", instructor: "Course Team" }
      ],
      "/api/roadmaps": [
        { id: 1, title: "Frontend", summary: "HTML, CSS, JavaScript and SPA development." },
        { id: 2, title: "Java Full Stack", summary: "Backend APIs, Spring Boot, and enterprise apps." },
        { id: 3, title: "Python Full Stack", summary: "Web apps, automation, and data pipelines." },
        { id: 4, title: "AWS", summary: "Cloud architecture, deployment, and DevOps." },
        { id: 5, title: "VLSI", summary: "Chip design, verification, and hardware modeling." },
        { id: 6, title: "Embedded Systems", summary: "IoT firmware and real-time systems." }
      ],
      "/roadmaps": [
        { id: 1, title: "Frontend", summary: "HTML, CSS, JavaScript and SPA development." },
        { id: 2, title: "Java Full Stack", summary: "Backend APIs, Spring Boot, and enterprise apps." },
        { id: 3, title: "Python Full Stack", summary: "Web apps, automation, and data pipelines." },
        { id: 4, title: "AWS", summary: "Cloud architecture, deployment, and DevOps." },
        { id: 5, title: "VLSI", summary: "Chip design, verification, and hardware modeling." },
        { id: 6, title: "Embedded Systems", summary: "IoT firmware and real-time systems." }
      ],
      "/api/practice": [
        { id: 1, title: "Binary Search", category: "Algorithms", difficulty: "Medium" },
        { id: 2, title: "String Reversal", category: "Strings", difficulty: "Easy" },
        { id: 3, title: "Array Sum", category: "Data Structures", difficulty: "Easy" }
      ],
      "/practice": [
        { id: 1, title: "Binary Search", category: "Algorithms", difficulty: "Medium" },
        { id: 2, title: "String Reversal", category: "Strings", difficulty: "Easy" },
        { id: 3, title: "Array Sum", category: "Data Structures", difficulty: "Easy" }
      ],
      "/api/assessments": [
        { id: 1, title: "Midterm Coding Test", status: "Upcoming" },
        { id: 2, title: "Weekly Quiz 1", status: "Completed" }
      ],
      "/api/announcements": [
        { id: 1, title: "New Java Course Released", date: "2026-08-01" },
        { id: 2, title: "NS COMPILER Scheduled Maintenance", date: "2026-08-05" }
      ],
      "/api/admin/dashboard": { totalStudents: 120, totalManagers: 5, totalEmployees: 12, totalCourses: 16, totalRoadmaps: 8, totalAssessments: 14, recentUsers: ["STD-1001", "NS-2609", "NS-2604"] }
    };

    const normalizedApiPath = path.replace(/\/api\//, "/");
    const apiAliasPath = path.startsWith("/api") ? path.slice(4) : "/api" + path;

    if (stubData[path]) {
      return new Promise((resolve) => setTimeout(() => resolve(stubData[path]), 120));
    }
    if (stubData[normalizedApiPath]) {
      return new Promise((resolve) => setTimeout(() => resolve(stubData[normalizedApiPath]), 120));
    }
    if (stubData[apiAliasPath]) {
      return new Promise((resolve) => setTimeout(() => resolve(stubData[apiAliasPath]), 120));
    }

    if (path === "/api/auth/login" && method === "POST") {
      const { userId, password } = data || {};
      if (!userId || !password) {
        throw new Error("Missing credentials.");
      }
      const profile = stubAuth[userId.toUpperCase()];
      if (!profile || password !== "Password@123") {
        throw new Error("Invalid user ID or password.");
      }
      return new Promise((resolve) => setTimeout(() => resolve({ token: "demo-jwt-token", ...profile }), 200));
    }

    if (stubData[path]) {
      return new Promise((resolve) => setTimeout(() => resolve(stubData[path]), 120));
    }

    return new Promise((_, reject) => setTimeout(() => reject(new Error("No API available for " + path)), 120));
  }

  const url = apiBaseUrl + path;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    }
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "API request failed: " + response.status);
  }
  return response.json();
}

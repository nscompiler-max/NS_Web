async function loadRoadmaps() {
  try {
    const roadmaps = await apiRequest("/roadmaps", "GET");
    const container = document.getElementById("roadmapContainer");

    if (!container) return;
    container.innerHTML = "";

    roadmaps.forEach((roadmap) => {
      container.innerHTML += `
        <div class="dashboard-card">
          <h3>${roadmap.title}</h3>
          <p>${roadmap.description}</p>
          <p><b>Duration:</b> ${roadmap.duration}</p>
          <button class="btn btn-outline">View Path</button>
        </div>
      `;
    });
  } catch (error) {
    const container = document.getElementById("roadmapContainer");
    if (container) {
      container.innerHTML = "<h3>Unable to load career roadmaps.</h3>";
    }
  }
}

loadRoadmaps();

async function loadCourses(){

try{

const courses=await apiRequest("/courses","GET");

const container=document.getElementById("courseContainer");

container.innerHTML="";

courses.forEach(course=>{
container.innerHTML += `
<div class="dashboard-card">
<h3>${course.title}</h3>
<p>${course.description}</p>
<p><b>Category:</b> ${course.category}</p>
<button class="btn btn-primary">Continue Learning</button>
</div>`;
});

container.innerHTML += `
<div class="dashboard-card">
<h3>Verilog HDL & ECE VLSI</h3>
<p>Complete Verilog syllabus covering HDL foundations, RTL, digital design, FSMs, memories, CDC, verification, timing, synthesis, and VLSI projects.</p>
<p><b>Category:</b> ECE / VLSI</p>
<a class="btn btn-primary" href="verilog-notes.html">Continue Learning</a>
</div>`;

}catch(e){

document.getElementById("courseContainer").innerHTML="<h3>Unable to load courses.</h3>";

}

}

loadCourses();

document.getElementById("logoutBtn").onclick=function(){

localStorage.clear();

};
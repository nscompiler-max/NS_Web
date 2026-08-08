async function loadProblems(){

try{

const problems=await apiRequest("/practice","GET");

const container=document.getElementById("problemContainer");

container.innerHTML="";

problems.forEach(problem=>{

container.innerHTML+=`

<div class="dashboard-card">

<h3>${problem.title}</h3>

<p>${problem.category}</p>

<p><b>Difficulty :</b> ${problem.difficulty}</p>

<p>${problem.description}</p>

<a href="problem.html?id=${problem.id}" class="btn btn-primary">

Solve Problem

</a>

</div>

`;

});

}catch(e){

document.getElementById("problemContainer").innerHTML="<h3>No Coding Problems Found.</h3>";

}

}

loadProblems();

document.getElementById("logoutBtn").onclick=function(){

localStorage.clear();

};
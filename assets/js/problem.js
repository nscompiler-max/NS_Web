const problemData = {
  1: {
    title: "Binary Search",
    category: "Algorithms",
    difficulty: "Medium",
    description: "Implement binary search for a sorted array.",
    input: "5 1 2 3 4 5 3",
    output: "Found at index 2"
  },
  2: {
    title: "String Reversal",
    category: "Strings",
    difficulty: "Easy",
    description: "Reverse input text without built-in functions.",
    input: "hello",
    output: "olleh"
  },
  3: {
    title: "Array Sum",
    category: "Data Structures",
    difficulty: "Easy",
    description: "Calculate the sum of array elements.",
    input: "1 2 3 4 5",
    output: "15"
  }
};

function getProblemId() {
  return new URLSearchParams(window.location.search).get("id") || "1";
}

function loadProblemDetails() {
  const id = getProblemId();
  const problem = problemData[id] || problemData[1];
  const container = document.getElementById("problemDetails");
  if (!container) return;

  container.innerHTML = `
    <h2>${problem.title}</h2>
    <p><strong>Category:</strong> ${problem.category}</p>
    <p><strong>Difficulty:</strong> ${problem.difficulty}</p>
    <p>${problem.description}</p>
    <p><strong>Example Input:</strong> ${problem.input}</p>
    <p><strong>Expected Output:</strong> ${problem.output}</p>
  `;
}

function runCode() {
  const output = document.getElementById("output");
  if (!output) return;
  output.textContent = "Running code...";
  setTimeout(() => {
    output.textContent = "Output:\n" + (problemData[getProblemId()]?.output || "Execution completed.");
  }, 600);
}

function submitCode() {
  const output = document.getElementById("output");
  if (!output) return;
  output.textContent = "Submitting solution...";
  setTimeout(() => {
    output.textContent = "Solution submitted successfully.\nAll test cases passed.";
  }, 600);
}

loadProblemDetails();

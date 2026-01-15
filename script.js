function extractTasks() {
  const text = document.getElementById("syllabus").value;
  const output = document.getElementById("output");
  output.innerHTML = "";

  if (text.trim() === "") {
    alert("Please paste syllabus text!");
    return;
  }

  // Simple AI-like keyword detection
  const keywords = ["assignment", "exam", "project", "deadline", "test"];
  const sentences = text.split(".");

  sentences.forEach(sentence => {
    keywords.forEach(word => {
      if (sentence.toLowerCase().includes(word)) {
        const li = document.createElement("li");
        li.textContent = sentence.trim();
        output.appendChild(li);
      }
    });
  });

  if (output.innerHTML === "") {
    output.innerHTML = "<li>No deadlines detected.</li>";
  }
}

const stopWords = new Set([
  "the", "and", "for", "with", "that", "this", "from", "your", "will", "have",
  "are", "you", "our", "not", "but", "all", "can", "was", "has", "been", "more",
  "than", "who", "what", "when", "where", "which", "about", "into", "over",
  "also", "such", "their", "them", "they", "work", "team", "role", "skills",
  "experience", "ability", "strong", "using", "including", "required", "preferred"
]);

function extractKeywords(text) {
  const words = text.toLowerCase().match(/\b[a-z][a-z0-9+#.-]{2,}\b/g) || [];
  const counts = {};
  for (const w of words) {
    if (!stopWords.has(w)) {
      counts[w] = (counts[w] || 0) + 1;
    }
  }
  return Object.keys(counts);
}

document.getElementById("analyzeBtn").addEventListener("click", () => {
  const resumeText = document.getElementById("resumeInput").value.trim();
  const jobText = document.getElementById("jobInput").value.trim();

  if (!resumeText || !jobText) {
    alert("Please paste both your resume and the job description.");
    return;
  }

  const resumeWords = new Set(extractKeywords(resumeText));
  const jobWords = extractKeywords(jobText);

  const matched = jobWords.filter((word) => resumeWords.has(word));
  const missing = jobWords.filter((word) => !resumeWords.has(word));

  const score = jobWords.length ? Math.round((matched.length / jobWords.length) * 100) : 0;

  document.getElementById("scoreValue").textContent = `${score}%`;
  document.getElementById("matchedList").innerHTML = matched.length
    ? matched.map((w) => `<span>${w}</span>`).join("")
    : "<span>None found</span>";
  document.getElementById("missingList").innerHTML = missing.length
    ? missing.slice(0, 30).map((w) => `<span>${w}</span>`).join("")
    : "<span>None! Great match</span>";

  document.getElementById("results").classList.remove("hidden");
});

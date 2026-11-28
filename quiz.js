const QUESTIONS = [
  { q: "Which HTML tag creates a hyperlink?", options: ["<a>", "<link>", "<href>", "<url>"], answer: 0 },
  { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], answer: 1 },
  { q: "Which method adds an item to the end of an array?", options: ["push", "pop", "shift", "concat"], answer: 0 },
  { q: "What is the result of typeof null in JavaScript?", options: ["null", "undefined", "object", "number"], answer: 2 },
];

function score(answers, questions = QUESTIONS) {
  return questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
}

function grade(points, total) {
  const pct = total === 0 ? 0 : points / total;
  if (pct >= 0.8) return "Great job";
  if (pct >= 0.5) return "Not bad";
  return "Keep practicing";
}

if (typeof module !== "undefined") module.exports = { QUESTIONS, score, grade };

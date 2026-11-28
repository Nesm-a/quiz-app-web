let current = 0;
const answers = [];
const box = document.getElementById("quiz");

function render() {
  if (current >= QUESTIONS.length) {
    const pts = score(answers);
    box.innerHTML = `<h2>${grade(pts, QUESTIONS.length)}</h2><p>You got ${pts} of ${QUESTIONS.length}.</p><button id="again">Try again</button>`;
    document.getElementById("again").onclick = () => { current = 0; answers.length = 0; render(); };
    return;
  }
  const q = QUESTIONS[current];
  box.innerHTML = `<p class="count">Question ${current + 1} / ${QUESTIONS.length}</p><h2></h2>`;
  box.querySelector("h2").textContent = q.q;
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.textContent = opt;
    b.onclick = () => { answers[current] = i; current++; render(); };
    box.appendChild(b);
  });
}
render();

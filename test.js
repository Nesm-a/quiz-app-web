const assert = require("assert");
const { score, grade, QUESTIONS } = require("./quiz");
assert.strictEqual(score(QUESTIONS.map(q => q.answer)), QUESTIONS.length);
assert.strictEqual(score([]), 0);
assert.strictEqual(grade(4, 4), "Great job");
assert.strictEqual(grade(2, 4), "Not bad");
assert.strictEqual(grade(0, 0), "Keep practicing");
console.log("ok");

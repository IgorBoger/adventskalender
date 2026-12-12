const test = require("node:test");
const assert = require("node:assert/strict");
const { loadAdvent } = require("./load-advent");

const Advent = loadAdvent(["js/config.js", "js/game.js", "data/questions.js"]);
const questions = Advent.questions;
const game = Advent.game;

test("questions cover all 24 days exactly once", () => {
  assert.equal(Array.isArray(questions), true);
  assert.equal(questions.length, 24);

  const days = questions.map((question) => question.day).sort((left, right) => left - right);
  assert.deepEqual(Array.from(days), Array.from({ length: 24 }, (_, index) => index + 1));
});

test("questions use the planned type mix", () => {
  const counts = questions.reduce((result, question) => {
    result[question.type] = (result[question.type] || 0) + 1;
    return result;
  }, {});

  assert.deepEqual({ ...counts }, { mc: 18, text: 4, speedclick: 2 });

  const textDays = questions
    .filter((question) => question.type === "text")
    .map((question) => question.day)
    .sort((left, right) => left - right);
  assert.deepEqual(Array.from(textDays), [5, 10, 16, 21]);

  const speedclickDays = questions
    .filter((question) => question.type === "speedclick")
    .map((question) => question.day)
    .sort((left, right) => left - right);
  assert.deepEqual(Array.from(speedclickDays), [12, 23]);

  assert.equal(questions.find((question) => question.day === 24).type, "mc");
});

test("multiple-choice questions have four options and a valid correct index", () => {
  for (const question of questions.filter((entry) => entry.type === "mc")) {
    assert.equal(Array.isArray(question.options), true, `day ${question.day}`);
    assert.equal(question.options.length, 4, `day ${question.day}`);
    assert.equal(Number.isInteger(question.correctIndex), true, `day ${question.day}`);
    assert.ok(question.correctIndex >= 0 && question.correctIndex < 4, `day ${question.day}`);
  }
});

test("text questions provide accepted answers and a placeholder", () => {
  for (const question of questions.filter((entry) => entry.type === "text")) {
    assert.equal(Array.isArray(question.answers), true, `day ${question.day}`);
    assert.ok(question.answers.length >= 1, `day ${question.day}`);
    assert.equal(typeof question.placeholder, "string", `day ${question.day}`);
  }
});

test("day 16 accepts common spellings for the 25 December", () => {
  const question = questions.find((entry) => entry.day === 16);
  const inputs = [
    "1. Weihnachtstag",
    "1.Weihnachtstag",
    "Erster Weihnachtstag",
    "Weihnachtstag",
    "1. Weihnachtsfeiertag",
    "25. Dezember",
    "25.12.",
    "Weihnachten"
  ];

  for (const input of inputs) {
    assert.equal(game.isCorrectTextAnswer(question, input), true, input);
  }
});

test("speedclick questions provide a valid symbol sequence and time limit", () => {
  for (const question of questions.filter((entry) => entry.type === "speedclick")) {
    assert.equal(game.isValidSpeedclickConfig(question), true, `day ${question.day}`);
    assert.equal(typeof question.instruction, "string", `day ${question.day}`);
  }
});

test("every question has reward metadata", () => {
  const animations = new Set(["sparkle", "snow", "twinkle"]);

  for (const question of questions) {
    assert.equal(typeof question.reward, "string", `day ${question.day}`);
    assert.ok(question.reward.length > 0, `day ${question.day}`);
    assert.equal(typeof question.rewardEmoji, "string", `day ${question.day}`);
    assert.equal(animations.has(question.rewardAnimation), true, `day ${question.day}`);
  }
});
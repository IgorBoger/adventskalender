const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadGame() {
  const context = { window: {} };
  context.window.Advent = {};
  vm.createContext(context);

  for (const file of ["config.js", "game.js"]) {
    const filename = path.join(__dirname, "..", "js", file);
    const source = fs.readFileSync(filename, "utf8");
    vm.runInContext(source, context, { filename: file });
  }

  return context.window.Advent.game;
}

const game = loadGame();

test("createSlotAssignment returns a full permutation with day 24 in the final slot", () => {
  const slots = game.createSlotAssignment(() => 0.42);

  assert.equal(slots.length, 24);
  assert.equal(slots[23], 24);
  assert.deepEqual(
    Array.from(slots.slice(0, 23)).sort((left, right) => left - right),
    Array.from({ length: 23 }, (_, index) => index + 1)
  );
});

test("createSlotAssignment is deterministic with a fixed random source", () => {
  const first = game.createSlotAssignment(() => 0.17);
  const second = game.createSlotAssignment(() => 0.17);

  assert.deepEqual(first, second);
});

test("isValidSlotAssignment accepts a valid permutation", () => {
  const slots = game.createSlotAssignment(() => 0.5);

  assert.equal(game.isValidSlotAssignment(slots), true);
});

test("isValidSlotAssignment rejects duplicates, wrong lengths and a wrong final day", () => {
  const valid = game.createSlotAssignment(() => 0.5);

  const duplicate = valid.slice();
  duplicate[0] = duplicate[1];
  assert.equal(game.isValidSlotAssignment(duplicate), false);

  assert.equal(game.isValidSlotAssignment(valid.slice(0, 23)), false);

  const wrongFinal = valid.slice();
  wrongFinal[23] = 23;
  wrongFinal[0] = 24;
  assert.equal(game.isValidSlotAssignment(wrongFinal), false);

  assert.equal(game.isValidSlotAssignment(null), false);
});

test("sanitizeSolvedDays keeps only the longest valid prefix", () => {
  assert.deepEqual(Array.from(game.sanitizeSolvedDays([1, 2, 4])), [1, 2]);
  assert.deepEqual(Array.from(game.sanitizeSolvedDays([1, 2, 3, 99])), [1, 2, 3]);
  assert.deepEqual(Array.from(game.sanitizeSolvedDays([0, 1, 2])), [1, 2]);
  assert.deepEqual(Array.from(game.sanitizeSolvedDays("1,2")), []);
  assert.deepEqual(Array.from(game.sanitizeSolvedDays(null)), []);
});

test("getNextPlayableDay returns the first unsolved day or null", () => {
  assert.equal(game.getNextPlayableDay([]), 1);
  assert.equal(game.getNextPlayableDay([1, 2, 3]), 4);

  const allSolved = Array.from({ length: 24 }, (_, index) => index + 1);
  assert.equal(game.getNextPlayableDay(allSolved), null);
});

test("getDoorState distinguishes solved, current and locked", () => {
  assert.equal(game.getDoorState(1, []), "current");
  assert.equal(game.getDoorState(2, []), "locked");
  assert.equal(game.getDoorState(1, [1, 2]), "solved");
  assert.equal(game.getDoorState(3, [1, 2]), "current");
  assert.equal(game.getDoorState(4, [1, 2]), "locked");
});

test("solveDay only accepts the next playable day", () => {
  assert.deepEqual(Array.from(game.solveDay(1, [])), [1]);
  assert.equal(game.solveDay(2, []), null);
  assert.equal(game.solveDay(3, [1]), null);
  assert.deepEqual(Array.from(game.solveDay(2, [1])), [1, 2]);
});

test("isCorrectMcAnswer checks the selected option", () => {
  const question = { type: "mc", correctIndex: 2 };

  assert.equal(game.isCorrectMcAnswer(question, 2), true);
  assert.equal(game.isCorrectMcAnswer(question, 1), false);
  assert.equal(game.isCorrectMcAnswer({ type: "text", correctIndex: 2 }, 2), false);
  assert.equal(game.isCorrectMcAnswer(null, 2), false);
});
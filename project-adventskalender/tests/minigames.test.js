const test = require("node:test");
const assert = require("node:assert/strict");
const { loadAdvent } = require("./load-advent");

const game = loadAdvent().game;

test("normalizeAnswer ignores case, punctuation, spacing and umlaut spelling", () => {
  assert.equal(game.normalizeAnswer("  Heiße Schokolade! "), "heisse schokolade");
  assert.equal(game.normalizeAnswer("Mistelzweig,"), "mistelzweig");
  assert.equal(game.normalizeAnswer("AÖÜß"), "aoeuess");
  assert.equal(game.normalizeAnswer("24.12."), "24 12");
  assert.equal(game.normalizeAnswer("1.Weihnachtstag"), "1 weihnachtstag");
  assert.equal(game.normalizeAnswer("   "), "");
  assert.equal(game.normalizeAnswer(null), "");
});

test("isCorrectTextAnswer accepts all configured answer variants", () => {
  const question = {
    type: "text",
    answers: ["Heiligabend", "Heiliger Abend", "24. Dezember"]
  };

  assert.equal(game.isCorrectTextAnswer(question, "heiligabend"), true);
  assert.equal(game.isCorrectTextAnswer(question, " HEILIGABEND! "), true);
  assert.equal(game.isCorrectTextAnswer(question, "heiliger abend"), true);
  assert.equal(game.isCorrectTextAnswer(question, "24. dezember"), true);
  assert.equal(game.isCorrectTextAnswer(question, "24.Dezember"), true);
  assert.equal(game.isCorrectTextAnswer(question, "Weihnachten"), false);
  assert.equal(game.isCorrectTextAnswer(question, ""), false);
  assert.equal(game.isCorrectTextAnswer(question, null), false);
  assert.equal(game.isCorrectTextAnswer({ type: "mc" }, "Heiligabend"), false);

  const dayQuestion = { type: "text", answers: ["1. Weihnachtstag"] };
  assert.equal(game.isCorrectTextAnswer(dayQuestion, "1.Weihnachtstag"), true);
});

test("isValidSpeedclickConfig validates symbols, sequence and time limit", () => {
  const valid = {
    type: "speedclick",
    symbols: [
      { id: "star", emoji: "⭐", label: "Stern" },
      { id: "bell", emoji: "🔔", label: "Glocke" },
      { id: "gift", emoji: "🎁", label: "Geschenk" }
    ],
    sequence: ["bell", "star", "gift"],
    timeLimitSeconds: 60
  };

  assert.equal(game.isValidSpeedclickConfig(valid), true);

  assert.equal(game.isValidSpeedclickConfig({
    ...valid,
    sequence: ["bell", "bell"]
  }), false);

  assert.equal(game.isValidSpeedclickConfig({
    ...valid,
    sequence: ["bell", "missing"]
  }), false);

  assert.equal(game.isValidSpeedclickConfig({
    ...valid,
    symbols: [valid.symbols[0], valid.symbols[0]]
  }), false);

  assert.equal(game.isValidSpeedclickConfig({
    ...valid,
    timeLimitSeconds: 0
  }), false);

  assert.equal(game.isValidSpeedclickConfig({ type: "mc" }), false);
});

test("advanceSpeedclick advances correctly and resets on a wrong step", () => {
  const sequence = ["bell", "star", "gift"];

  assert.deepEqual(
    { ...game.advanceSpeedclick(sequence, 0, "bell") },
    { progress: 1, correct: true }
  );
  assert.deepEqual(
    { ...game.advanceSpeedclick(sequence, 1, "star") },
    { progress: 2, correct: true }
  );
  assert.deepEqual(
    { ...game.advanceSpeedclick(sequence, 1, "gift") },
    { progress: 0, correct: false }
  );
  assert.deepEqual(
    { ...game.advanceSpeedclick(sequence, 0, "star") },
    { progress: 0, correct: false }
  );
});

test("isSpeedclickComplete detects a finished sequence", () => {
  assert.equal(game.isSpeedclickComplete(["a", "b"], 0), false);
  assert.equal(game.isSpeedclickComplete(["a", "b"], 1), false);
  assert.equal(game.isSpeedclickComplete(["a", "b"], 2), true);
  assert.equal(game.isSpeedclickComplete([], 0), false);
});

test("createSymbolOrder returns a shuffled copy without mutating the input", () => {
  const symbols = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const shuffled = game.createSymbolOrder(symbols, () => 0.5);

  assert.equal(shuffled.length, 3);
  assert.deepEqual(Array.from(shuffled).map((symbol) => symbol.id).sort(), ["a", "b", "c"]);
  assert.deepEqual(Array.from(symbols).map((symbol) => symbol.id), ["a", "b", "c"]);
});

test("getSpeedclickTimeLimit falls back to the configured default", () => {
  assert.equal(game.getSpeedclickTimeLimit({ timeLimitSeconds: 45 }), 45);
  assert.equal(game.getSpeedclickTimeLimit({}), 60);
  assert.equal(game.getSpeedclickTimeLimit({ timeLimitSeconds: -1 }), 60);
});
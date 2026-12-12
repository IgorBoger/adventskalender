const test = require("node:test");
const assert = require("node:assert/strict");
const { loadAdvent } = require("./load-advent");

const game = loadAdvent().game;

test("parseIsoDate accepts valid dates and rejects invalid input", () => {
  const date = game.parseIsoDate("2026-12-10");

  assert.notEqual(date, null);
  assert.equal(date.getFullYear(), 2026);
  assert.equal(date.getMonth(), 11);
  assert.equal(date.getDate(), 10);

  assert.equal(game.parseIsoDate("2026-02-30"), null);
  assert.equal(game.parseIsoDate("10.12.2026"), null);
  assert.equal(game.parseIsoDate(""), null);
  assert.equal(game.parseIsoDate(null), null);
});

test("getDateLockInfo covers off, before, during and after phases", () => {
  const off = game.getDateLockInfo(new Date(2026, 11, 10), false);
  assert.equal(off.phase, "off");
  assert.equal(off.allowedMaxDay, 24);

  const before = game.getDateLockInfo(new Date(2026, 10, 30), true);
  assert.equal(before.phase, "before");
  assert.equal(before.allowedMaxDay, 0);

  const first = game.getDateLockInfo(new Date(2026, 11, 1), true);
  assert.equal(first.phase, "during");
  assert.equal(first.allowedMaxDay, 1);

  const tenth = game.getDateLockInfo(new Date(2026, 11, 10), true);
  assert.equal(tenth.phase, "during");
  assert.equal(tenth.allowedMaxDay, 10);

  const christmasEve = game.getDateLockInfo(new Date(2026, 11, 24), true);
  assert.equal(christmasEve.phase, "during");
  assert.equal(christmasEve.allowedMaxDay, 24);

  const after = game.getDateLockInfo(new Date(2026, 11, 25), true);
  assert.equal(after.phase, "after");
  assert.equal(after.allowedMaxDay, 24);

  const january = game.getDateLockInfo(new Date(2027, 0, 5), true);
  assert.equal(january.phase, "before");
  assert.equal(january.allowedMaxDay, 0);
});

test("resolveDateLock reads URL overrides and simulated dates", () => {
  const now = new Date(2026, 11, 12);

  const defaultOff = game.resolveDateLock("", false, now);
  assert.equal(defaultOff.enabled, false);
  assert.equal(defaultOff.phase, "off");
  assert.equal(defaultOff.allowedMaxDay, 24);
  assert.equal(defaultOff.simulated, false);

  const forcedOn = game.resolveDateLock("?dateLock=1", false, now);
  assert.equal(forcedOn.enabled, true);
  assert.equal(forcedOn.phase, "during");
  assert.equal(forcedOn.allowedMaxDay, 12);

  const forcedOff = game.resolveDateLock("?dateLock=0", true, now);
  assert.equal(forcedOff.enabled, false);
  assert.equal(forcedOff.phase, "off");

  const simulatedBefore = game.resolveDateLock(
    "?dateLock=1&date=2026-11-30",
    false,
    now
  );
  assert.equal(simulatedBefore.phase, "before");
  assert.equal(simulatedBefore.allowedMaxDay, 0);
  assert.equal(simulatedBefore.simulated, true);

  const invalidDate = game.resolveDateLock("?dateLock=1&date=nope", false, now);
  assert.equal(invalidDate.phase, "during");
  assert.equal(invalidDate.allowedMaxDay, 12);
  assert.equal(invalidDate.simulated, false);
});

test("getNextPlayableDay respects the allowed maximum day", () => {
  assert.equal(game.getNextPlayableDay([], 0), null);
  assert.equal(game.getNextPlayableDay([], 1), 1);
  assert.equal(game.getNextPlayableDay([], 3), 1);
  assert.equal(game.getNextPlayableDay([1, 2], 2), null);
  assert.equal(game.getNextPlayableDay([1, 2], 5), 3);
  assert.equal(game.getNextPlayableDay([1, 2, 3], 2), null);
  assert.equal(game.getNextPlayableDay([1, 2, 3], 24), 4);
});

test("getDoorState and solveDay respect the allowed maximum day", () => {
  assert.equal(game.getDoorState(1, [], 0), "locked");
  assert.equal(game.getDoorState(1, [], 1), "current");
  assert.equal(game.getDoorState(2, [], 1), "locked");
  const solvedUntil23 = Array.from({ length: 23 }, (_, index) => index + 1);
  assert.equal(game.getDoorState(24, solvedUntil23, 23), "locked");
  assert.equal(game.getDoorState(24, solvedUntil23, 24), "current");
  assert.equal(game.getDoorState(5, [1, 2, 3, 4, 5], 10), "solved");

  assert.equal(game.solveDay(4, [1, 2, 3], 3), null);
  assert.deepEqual(
    Array.from(game.solveDay(4, [1, 2, 3], 5)),
    [1, 2, 3, 4]
  );
  assert.equal(game.solveDay(1, [], 0), null);
});
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const STORAGE_KEY = "weihnachtskalender.state.v1";

function createLocalStorage() {
  const data = new Map();

  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
    clear() {
      data.clear();
    }
  };
}

function loadModules(localStorage) {
  const context = {
    window: {
      localStorage,
      console: { warn() {} }
    }
  };
  context.window.Advent = {};
  vm.createContext(context);

  for (const file of ["config.js", "game.js", "storage.js"]) {
    const filename = path.join(__dirname, "..", "js", file);
    const source = fs.readFileSync(filename, "utf8");
    vm.runInContext(source, context, { filename: file });
  }

  return context.window.Advent;
}

test("load creates and persists a fresh state when none exists", () => {
  const localStorage = createLocalStorage();
  const Advent = loadModules(localStorage);
  const state = Advent.storage.load();

  assert.equal(state.version, 1);
  assert.equal(state.slots.length, 24);
  assert.equal(state.slots[23], 24);
  assert.deepEqual(Array.from(state.solved), []);
  assert.notEqual(localStorage.getItem(STORAGE_KEY), null);
});

test("state survives a reload with slots and solved days intact", () => {
  const localStorage = createLocalStorage();
  const first = loadModules(localStorage);
  const initial = first.storage.load();
  const progressed = { ...initial, solved: [1, 2, 3] };
  assert.equal(first.storage.save(progressed), true);

  const second = loadModules(localStorage);
  const reloaded = second.storage.load();

  assert.deepEqual(Array.from(reloaded.slots), Array.from(initial.slots));
  assert.deepEqual(Array.from(reloaded.solved), [1, 2, 3]);
});

test("load repairs invalid slots and non-contiguous solved days", () => {
  const localStorage = createLocalStorage();
  const Advent = loadModules(localStorage);
  const initial = Advent.storage.load();
  const broken = {
    version: 1,
    slots: [1, 1, 2, 3],
    solved: [1, 2, 4, 99]
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(broken));

  const repaired = Advent.storage.load();

  assert.deepEqual(Array.from(repaired.solved), [1, 2]);
  assert.equal(repaired.slots.length, 24);
  assert.equal(repaired.slots[23], 24);

  const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY));
  assert.deepEqual(Array.from(persisted.solved), [1, 2]);
  assert.equal(persisted.slots.length, 24);
});

test("load replaces unparsable JSON with a fresh state", () => {
  const localStorage = createLocalStorage();
  const Advent = loadModules(localStorage);
  localStorage.setItem(STORAGE_KEY, "{not valid json");

  const state = Advent.storage.load();

  assert.deepEqual(Array.from(state.solved), []);
  assert.equal(state.slots.length, 24);
  assert.equal(state.slots[23], 24);
});

test("reset clears progress and persists a new permutation", () => {
  const localStorage = createLocalStorage();
  const Advent = loadModules(localStorage);
  const initial = Advent.storage.load();
  Advent.storage.save({ ...initial, solved: [1, 2, 3] });

  const fresh = Advent.storage.reset(() => 0.31);

  assert.deepEqual(Array.from(fresh.solved), []);
  assert.equal(fresh.slots.length, 24);
  assert.equal(fresh.slots[23], 24);
  assert.deepEqual(
    JSON.parse(localStorage.getItem(STORAGE_KEY)),
    JSON.parse(JSON.stringify(fresh))
  );
});

test("a blocked localStorage falls back to memory and reports non-persistence", () => {
  const blocked = {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
    removeItem() {
      throw new Error("blocked");
    },
    clear() {
      throw new Error("blocked");
    }
  };

  const Advent = loadModules(blocked);
  const state = Advent.storage.load();

  assert.equal(state.slots.length, 24);
  assert.equal(Advent.storage.isPersistent(), false);
  assert.equal(Advent.storage.save({ ...state, solved: [1] }), false);

  const inMemory = Advent.storage.load();
  assert.deepEqual(Array.from(inMemory.solved), [1]);
});
window.Advent = window.Advent || {};

(function (Advent) {
  "use strict";

  const config = Advent.config;
  const game = Advent.game;

  let memoryState = null;
  let storageAvailable = true;

  function cloneState(state) {
    return JSON.parse(JSON.stringify(state));
  }

  function createFreshState(randomFn) {
    return {
      version: config.storageVersion,
      slots: game.createSlotAssignment(randomFn),
      solved: []
    };
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object") {
      return null;
    }

    const slots = game.isValidSlotAssignment(raw.slots)
      ? raw.slots.slice()
      : game.createSlotAssignment();
    const solved = game.sanitizeSolvedDays(raw.solved);

    return {
      version: config.storageVersion,
      slots,
      solved
    };
  }

  function statesMatch(left, right) {
    return JSON.stringify(left) === JSON.stringify(right);
  }

  function save(state) {
    memoryState = cloneState(state);

    if (!storageAvailable) {
      return false;
    }

    try {
      window.localStorage.setItem(config.storageKey, JSON.stringify(state));
      return true;
    } catch (error) {
      storageAvailable = false;
      window.console.warn("Adventskalender: Fortschritt kann nicht gespeichert werden.", error);
      return false;
    }
  }

  function load() {
    if (!storageAvailable) {
      if (!memoryState) {
        memoryState = createFreshState();
      }
      return cloneState(memoryState);
    }

    try {
      const raw = window.localStorage.getItem(config.storageKey);

      if (!raw) {
        const fresh = createFreshState();
        save(fresh);
        return fresh;
      }

      let parsed = null;
      try {
        parsed = JSON.parse(raw);
      } catch (error) {
        parsed = null;
      }

      const sanitized = sanitizeState(parsed);

      if (!sanitized) {
        const fresh = createFreshState();
        save(fresh);
        return fresh;
      }

      if (!statesMatch(parsed, sanitized)) {
        save(sanitized);
      } else {
        memoryState = cloneState(sanitized);
      }

      return sanitized;
    } catch (error) {
      storageAvailable = false;
      window.console.warn("Adventskalender: localStorage ist nicht verfügbar.", error);

      if (!memoryState) {
        memoryState = createFreshState();
      }

      return cloneState(memoryState);
    }
  }

  function reset(randomFn) {
    const fresh = createFreshState(randomFn);

    if (storageAvailable) {
      try {
        window.localStorage.setItem(config.storageKey, JSON.stringify(fresh));
      } catch (error) {
        storageAvailable = false;
        window.console.warn("Adventskalender: Fortschritt kann nicht gespeichert werden.", error);
      }
    }

    memoryState = cloneState(fresh);
    return fresh;
  }

  function isPersistent() {
    return storageAvailable;
  }

  Advent.storage = {
    load,
    save,
    reset,
    isPersistent
  };
})(window.Advent);
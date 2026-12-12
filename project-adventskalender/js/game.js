window.Advent = window.Advent || {};

(function (Advent) {
  "use strict";

  const TOTAL_DAYS = Advent.config.totalDays;
  const FINAL_DAY = Advent.config.finalDay;
  const DEFAULT_SPEEDCLICK_SECONDS = Advent.config.speedclickDefaultTimeLimit;

  function shuffleInPlace(items, randomFn) {
    const random = typeof randomFn === "function" ? randomFn : Math.random;

    for (let index = items.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      const temporary = items[index];
      items[index] = items[swapIndex];
      items[swapIndex] = temporary;
    }

    return items;
  }

  function createSlotAssignment(randomFn) {
    const days = [];

    for (let day = 1; day < FINAL_DAY; day += 1) {
      days.push(day);
    }

    shuffleInPlace(days, randomFn);
    days.push(FINAL_DAY);

    return days;
  }

  function isValidSlotAssignment(slots) {
    if (!Array.isArray(slots) || slots.length !== TOTAL_DAYS) {
      return false;
    }

    if (slots[TOTAL_DAYS - 1] !== FINAL_DAY) {
      return false;
    }

    const seen = new Set();

    for (const day of slots) {
      if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS || seen.has(day)) {
        return false;
      }
      seen.add(day);
    }

    return seen.size === TOTAL_DAYS;
  }

  function sanitizeSolvedDays(value) {
    if (!Array.isArray(value)) {
      return [];
    }

    const solvedSet = new Set(
      value.filter((day) => Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS)
    );
    const prefix = [];

    for (let day = 1; day <= TOTAL_DAYS; day += 1) {
      if (!solvedSet.has(day)) {
        break;
      }
      prefix.push(day);
    }

    return prefix;
  }

  function clampAllowedMax(allowedMaxDay) {
    if (!Number.isInteger(allowedMaxDay)) {
      return TOTAL_DAYS;
    }

    return Math.min(Math.max(allowedMaxDay, 0), TOTAL_DAYS);
  }

  function getNextPlayableDay(solvedDays, allowedMaxDay) {
    const limit = clampAllowedMax(allowedMaxDay);
    const solved = new Set(Array.isArray(solvedDays) ? solvedDays : []);

    for (let day = 1; day <= limit; day += 1) {
      if (!solved.has(day)) {
        return day;
      }
    }

    return null;
  }

  function getDoorState(day, solvedDays, allowedMaxDay) {
    const solved = Array.isArray(solvedDays) ? solvedDays : [];

    if (solved.includes(day)) {
      return "solved";
    }

    return day === getNextPlayableDay(solved, allowedMaxDay) ? "current" : "locked";
  }

  function solveDay(day, solvedDays, allowedMaxDay) {
    const solved = Array.isArray(solvedDays) ? solvedDays : [];

    if (!Number.isInteger(day) || day !== getNextPlayableDay(solved, allowedMaxDay)) {
      return null;
    }

    return solved.concat(day).sort((left, right) => left - right);
  }

  function isCorrectMcAnswer(question, selectedIndex) {
    return Boolean(question)
      && question.type === "mc"
      && Number.isInteger(selectedIndex)
      && question.correctIndex === selectedIndex;
  }

  function normalizeAnswer(value) {
    if (typeof value !== "string") {
      return "";
    }

    return value
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[\p{P}\p{S}]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isCorrectTextAnswer(question, value) {
    if (!question || question.type !== "text" || !Array.isArray(question.answers)) {
      return false;
    }

    const normalized = normalizeAnswer(value);

    if (!normalized) {
      return false;
    }

    return question.answers.some((answer) => normalizeAnswer(answer) === normalized);
  }

  function isValidSpeedclickConfig(question) {
    if (!question || question.type !== "speedclick") {
      return false;
    }

    const symbols = question.symbols;
    const sequence = question.sequence;

    if (!Array.isArray(symbols) || symbols.length < 2) {
      return false;
    }

    if (!Array.isArray(sequence) || sequence.length < 2 || sequence.length > symbols.length) {
      return false;
    }

    const symbolIds = new Set();

    for (const symbol of symbols) {
      if (!symbol || typeof symbol.id !== "string" || symbol.id.length === 0 || symbolIds.has(symbol.id)) {
        return false;
      }
      symbolIds.add(symbol.id);
    }

    const usedIds = new Set();

    for (const id of sequence) {
      if (!symbolIds.has(id) || usedIds.has(id)) {
        return false;
      }
      usedIds.add(id);
    }

    const timeLimit = Number(question.timeLimitSeconds);
    return Number.isFinite(timeLimit) && timeLimit > 0;
  }

  function advanceSpeedclick(sequence, progress, symbolId) {
    if (!Array.isArray(sequence) || sequence.length === 0) {
      return { progress: 0, correct: false };
    }

    const index = Number.isInteger(progress) ? progress : 0;

    if (index < 0 || index >= sequence.length) {
      return { progress: index, correct: false };
    }

    if (sequence[index] !== symbolId) {
      return { progress: 0, correct: false };
    }

    return { progress: index + 1, correct: true };
  }

  function isSpeedclickComplete(sequence, progress) {
    return Array.isArray(sequence)
      && sequence.length > 0
      && Number.isInteger(progress)
      && progress >= sequence.length;
  }

  function createSymbolOrder(symbols, randomFn) {
    return shuffleInPlace(Array.isArray(symbols) ? symbols.slice() : [], randomFn);
  }

  function getSpeedclickTimeLimit(question) {
    const timeLimit = Number(question && question.timeLimitSeconds);
    return Number.isFinite(timeLimit) && timeLimit > 0 ? timeLimit : DEFAULT_SPEEDCLICK_SECONDS;
  }

  function parseIsoDate(value) {
    if (typeof value !== "string") {
      return null;
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());

    if (!match) {
      return null;
    }

    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const date = new Date(year, month, day);

    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
      return null;
    }

    return date;
  }

  function parseQuery(search) {
    const result = {};
    const raw = String(search || "").replace(/^\?/, "");

    if (!raw) {
      return result;
    }

    for (const pair of raw.split("&")) {
      if (!pair) {
        continue;
      }

      const parts = pair.split("=");
      const rawKey = parts[0];
      const rawValue = parts.length > 1 ? parts.slice(1).join("=") : "";

      try {
        result[decodeURIComponent(rawKey.replace(/\+/g, " "))] = decodeURIComponent(
          rawValue.replace(/\+/g, " ")
        );
      } catch (error) {
        // Malformed query pairs are ignored.
      }
    }

    return result;
  }

  function getDateLockInfo(date, enabled) {
    if (!enabled) {
      return {
        enabled: false,
        phase: "off",
        allowedMaxDay: TOTAL_DAYS,
        todayDay: date.getDate()
      };
    }

    const month = date.getMonth();
    const day = date.getDate();

    if (month !== 11) {
      return {
        enabled: true,
        phase: "before",
        allowedMaxDay: 0,
        todayDay: day
      };
    }

    if (day <= FINAL_DAY) {
      return {
        enabled: true,
        phase: "during",
        allowedMaxDay: day,
        todayDay: day
      };
    }

    return {
      enabled: true,
      phase: "after",
      allowedMaxDay: TOTAL_DAYS,
      todayDay: day
    };
  }

  function resolveDateLock(search, defaultEnabled, now) {
    const params = parseQuery(search);
    let enabled = Boolean(defaultEnabled);

    if (params.dateLock === "1" || params.dateLock === "true") {
      enabled = true;
    }

    if (params.dateLock === "0" || params.dateLock === "false") {
      enabled = false;
    }

    const baseDate = now instanceof Date && !Number.isNaN(now.getTime()) ? now : new Date();
    const simulatedDate = parseIsoDate(params.date);
    const date = simulatedDate || baseDate;
    const info = getDateLockInfo(date, enabled);

    return {
      ...info,
      date,
      simulated: Boolean(simulatedDate)
    };
  }

  Advent.game = {
    totalDays: TOTAL_DAYS,
    finalDay: FINAL_DAY,
    createSlotAssignment,
    isValidSlotAssignment,
    sanitizeSolvedDays,
    getNextPlayableDay,
    getDoorState,
    solveDay,
    isCorrectMcAnswer,
    normalizeAnswer,
    isCorrectTextAnswer,
    isValidSpeedclickConfig,
    advanceSpeedclick,
    isSpeedclickComplete,
    createSymbolOrder,
    getSpeedclickTimeLimit,
    parseIsoDate,
    getDateLockInfo,
    resolveDateLock
  };
})(window.Advent);
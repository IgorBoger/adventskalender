(function (Advent) {
  "use strict";

  const questions = Advent.questions;
  let dateLock = Advent.game.resolveDateLock(
    window.location.search,
    Advent.config.dateLockEnabled,
    new Date()
  );
  let state = Advent.storage.load();

  Advent.ui.init({
    questions,
    state,
    dateLock,
    isPersistent: Advent.storage.isPersistent(),
    onSolve(day) {
      const solved = Advent.game.solveDay(day, state.solved, dateLock.allowedMaxDay);

      if (!solved) {
        return null;
      }

      state = { ...state, solved };
      Advent.storage.save(state);

      if (!Advent.storage.isPersistent()) {
        Advent.ui.showStorageNotice();
      }

      return state;
    },
    onReset() {
      state = Advent.storage.reset();

      if (!Advent.storage.isPersistent()) {
        Advent.ui.showStorageNotice();
      }

      return state;
    }
  });

  function refreshDateLock() {
    const next = Advent.game.resolveDateLock(
      window.location.search,
      Advent.config.dateLockEnabled,
      new Date()
    );

    if (
      next.enabled !== dateLock.enabled
      || next.phase !== dateLock.phase
      || next.allowedMaxDay !== dateLock.allowedMaxDay
    ) {
      dateLock = next;
      Advent.ui.setDateLock(dateLock);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      refreshDateLock();
    }
  });

  window.addEventListener("focus", refreshDateLock);
  window.setInterval(refreshDateLock, 60000);
})(window.Advent);
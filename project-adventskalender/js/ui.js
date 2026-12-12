window.Advent = window.Advent || {};

(function (Advent) {
  "use strict";

  const game = Advent.game;
  const DEFAULT_DATE_LOCK = {
    enabled: false,
    phase: "off",
    allowedMaxDay: game.totalDays,
    todayDay: 0
  };

  const ICONS = {
    lock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="10" width="16" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>',
    star: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"></path></svg>',
    check: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6L9 17l-5-5"></path></svg>'
  };

  const FINALE_TREE_SVG = `
    <svg class="finale__tree" viewBox="0 0 320 380" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="finaleTreeGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2f8563"></stop>
          <stop offset="1" stop-color="#0b2a22"></stop>
        </linearGradient>
        <radialGradient id="finaleStarGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff7dd"></stop>
          <stop offset="0.6" stop-color="#f2c86b"></stop>
          <stop offset="1" stop-color="#d9a441"></stop>
        </radialGradient>
        <filter id="finaleGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur"></feGaussianBlur>
          <feMerge>
            <feMergeNode in="blur"></feMergeNode>
            <feMergeNode in="SourceGraphic"></feMergeNode>
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="160" cy="356" rx="118" ry="15" fill="rgba(0,0,0,0.38)"></ellipse>
      <rect x="146" y="300" width="28" height="56" rx="8" fill="#5a3a22"></rect>
      <path d="M160 48 L216 150 L104 150 Z" fill="url(#finaleTreeGradient)"></path>
      <path d="M160 108 L246 232 L74 232 Z" fill="url(#finaleTreeGradient)"></path>
      <path d="M160 170 L286 322 L34 322 Z" fill="url(#finaleTreeGradient)"></path>
      <g class="finale__lights">
        <circle class="finale__light" cx="160" cy="82" r="4" fill="#f2c86b" style="animation-delay: 0s"></circle>
        <circle class="finale__light" cx="137" cy="118" r="3.5" fill="#f7edda" style="animation-delay: 0.4s"></circle>
        <circle class="finale__light" cx="181" cy="130" r="4" fill="#b5453c" style="animation-delay: 0.9s"></circle>
        <circle class="finale__light" cx="117" cy="182" r="4" fill="#f2c86b" style="animation-delay: 1.2s"></circle>
        <circle class="finale__light" cx="160" cy="196" r="3.5" fill="#f7edda" style="animation-delay: 0.2s"></circle>
        <circle class="finale__light" cx="204" cy="184" r="4" fill="#f2c86b" style="animation-delay: 1.6s"></circle>
        <circle class="finale__light" cx="236" cy="220" r="3.5" fill="#b5453c" style="animation-delay: 0.7s"></circle>
        <circle class="finale__light" cx="88" cy="224" r="4" fill="#f7edda" style="animation-delay: 1.1s"></circle>
        <circle class="finale__light" cx="126" cy="250" r="4" fill="#f2c86b" style="animation-delay: 0.5s"></circle>
        <circle class="finale__light" cx="196" cy="252" r="3.5" fill="#f7edda" style="animation-delay: 1.4s"></circle>
        <circle class="finale__light" cx="164" cy="272" r="4" fill="#b5453c" style="animation-delay: 0.3s"></circle>
        <circle class="finale__light" cx="228" cy="286" r="4" fill="#f2c86b" style="animation-delay: 1.8s"></circle>
        <circle class="finale__light" cx="92" cy="286" r="3.5" fill="#f2c86b" style="animation-delay: 0.8s"></circle>
        <circle class="finale__light" cx="58" cy="308" r="4" fill="#f7edda" style="animation-delay: 1.3s"></circle>
        <circle class="finale__light" cx="262" cy="308" r="4" fill="#b5453c" style="animation-delay: 0.6s"></circle>
        <circle class="finale__light" cx="160" cy="310" r="3.5" fill="#f2c86b" style="animation-delay: 1.7s"></circle>
      </g>
      <g class="finale__star" filter="url(#finaleGlow)">
        <path d="M160 4 L167 26 L190 27 L172 41 L178 63 L160 50 L142 63 L148 41 L130 27 L153 26 Z" fill="url(#finaleStarGradient)"></path>
      </g>
    </svg>`;

  const elements = {};
  const callbacks = {};

  let questions = [];
  let state = null;
  let dateLockInfo = DEFAULT_DATE_LOCK;
  let announceTimer = null;
  let lastOpenedDay = null;
  let solvedInDialog = false;
  let speedclickSession = null;
  let finaleTimers = [];

  function cacheElements() {
    elements.grid = document.getElementById("calendar-grid");
    elements.hint = document.getElementById("calendar-hint");
    elements.taskDialog = document.getElementById("task-dialog");
    elements.taskContent = document.getElementById("task-content");
    elements.resetDialog = document.getElementById("reset-dialog");
    elements.resetButton = document.getElementById("reset-button");
    elements.resetCancel = document.getElementById("reset-cancel");
    elements.resetConfirm = document.getElementById("reset-confirm");
    elements.liveRegion = document.getElementById("live-region");
    elements.taskLive = document.getElementById("task-live");
    elements.resetLive = document.getElementById("reset-live");
    elements.storageNotice = document.getElementById("storage-notice");
    elements.snow = document.getElementById("snow");
  }

  function init(options) {
    questions = options.questions;
    state = options.state;
    dateLockInfo = options.dateLock || DEFAULT_DATE_LOCK;
    callbacks.onSolve = options.onSolve;
    callbacks.onReset = options.onReset;

    cacheElements();
    bindEvents();
    createSnow();
    renderCalendar();

    if (options.isPersistent === false) {
      showStorageNotice();
    }

    scrollCurrentIntoView(false);
  }

  function showStorageNotice() {
    if (elements.storageNotice) {
      elements.storageNotice.hidden = false;
    }
  }

  function setDateLock(next) {
    dateLockInfo = next || DEFAULT_DATE_LOCK;
    renderCalendar();

    if (elements.taskDialog && elements.taskDialog.open && lastOpenedDay !== null) {
      const doorState = game.getDoorState(lastOpenedDay, state.solved, getAllowedMax());

      if (doorState === "locked") {
        closeTask();
        announce("Der Weihnachtskalender ist für diesen Zeitraum geschlossen.");
      }
    }
  }

  function bindEvents() {
    elements.resetButton.addEventListener("click", openResetDialog);
    elements.resetCancel.addEventListener("click", () => elements.resetDialog.close());
    elements.resetConfirm.addEventListener("click", confirmReset);
    elements.taskDialog.addEventListener("close", onTaskClosed);
  }

  function onTaskClosed() {
    window.clearTimeout(announceTimer);
    announceTimer = null;
    stopSpeedclickSession();
    clearFinaleTimers();
    setFinaleMode(false);

    const nextDay = game.getNextPlayableDay(state.solved, getAllowedMax());
    const targetDay = solvedInDialog && nextDay !== null ? nextDay : lastOpenedDay;

    focusDoor(targetDay);

    if (solvedInDialog) {
      scrollCurrentIntoView(true);
    }
  }

  function focusDoor(day) {
    if (day === null) {
      return;
    }

    const door = elements.grid.querySelector(`[data-day="${day}"]`);
    if (!door || door.disabled) {
      return;
    }

    window.requestAnimationFrame(() => door.focus({ preventScroll: true }));
  }

  function getAllowedMax() {
    return dateLockInfo ? dateLockInfo.allowedMaxDay : game.totalDays;
  }

  function renderCalendar() {
    const allowedMax = getAllowedMax();
    const slotByDay = new Map();
    state.slots.forEach((day, slot) => slotByDay.set(day, slot));

    elements.grid.replaceChildren();

    for (let day = 1; day <= game.totalDays; day += 1) {
      const slot = slotByDay.get(day);
      const doorState = game.getDoorState(day, state.solved, allowedMax);
      elements.grid.appendChild(createDoorButton(day, slot, doorState));
    }

    const allSolved = state.solved.length === game.totalDays;
    document.body.classList.toggle("is-complete", allSolved);
    elements.hint.textContent = getHintText(allSolved);
  }

  function getHintText(allSolved) {
    if (allSolved) {
      return "Alle 24 Türchen sind gelöst — frohe Weihnachten!";
    }

    const nextDay = game.getNextPlayableDay(state.solved, getAllowedMax());

    if (!dateLockInfo || !dateLockInfo.enabled) {
      return "Löse ein Türchen, um das nächste zu öffnen.";
    }

    if (dateLockInfo.phase === "before") {
      return "Der Weihnachtskalender öffnet sich am 1. Dezember.";
    }

    if (dateLockInfo.phase === "after") {
      return "Alle Türchen sind jetzt nachholbar — löse sie der Reihe nach.";
    }

    if (nextDay === null) {
      if (state.solved.length > dateLockInfo.allowedMaxDay) {
        return "Alle Türchen bis heute sind bereits gelöst.";
      }

      const nextOpeningDay = Math.min(dateLockInfo.allowedMaxDay + 1, game.totalDays);
      return `Für heute bist du fertig — Türchen ${nextOpeningDay} öffnet sich morgen.`;
    }

    if (nextDay === dateLockInfo.allowedMaxDay) {
      return `Heute ist Türchen ${nextDay} dran.`;
    }

    return `Türchen ${nextDay} ist als nächstes dran — verpasste Tage lassen sich nachholen.`;
  }

  function createDoorButton(day, slot, doorState) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `door door--slot-${slot} door--${doorState}`;
    button.dataset.day = String(day);
    button.setAttribute("aria-label", doorAriaLabel(day, doorState));

    if (day === game.finalDay) {
      button.classList.add("door--final");
    }

    if (doorState === "locked") {
      button.disabled = true;
    }

    const labelText = doorLabelText(day, doorState);
    if (labelText) {
      const label = document.createElement("span");
      label.className = "door__label";
      label.textContent = labelText;
      button.appendChild(label);
    }

    const number = document.createElement("span");
    number.className = "door__number";
    number.textContent = String(day);
    button.appendChild(number);

    const icon = document.createElement("span");
    icon.className = "door__icon";
    icon.innerHTML = doorState === "solved"
      ? ICONS.check
      : doorState === "current"
        ? ICONS.star
        : ICONS.lock;
    button.appendChild(icon);

    button.addEventListener("click", () => openDoor(day));
    return button;
  }

  function doorAriaLabel(day, doorState) {
    if (doorState === "solved") {
      return `Türchen ${day}, gelöst — Belohnung ansehen`;
    }
    if (doorState === "current") {
      return `Weiter zu Türchen ${day}`;
    }
    return `Türchen ${day}, verriegelt`;
  }

  function doorLabelText(day, doorState) {
    if (day === game.finalDay) {
      return "Finale";
    }
    if (doorState === "current") {
      return "Öffnen";
    }
    if (doorState === "solved") {
      return "Gelöst";
    }
    return "";
  }

  function openDoor(day) {
    const question = questions.find((entry) => entry.day === day);
    if (!question) {
      return;
    }

    lastOpenedDay = day;
    solvedInDialog = false;
    stopSpeedclickSession();
    clearFinaleTimers();
    setFinaleMode(false);

    const doorState = game.getDoorState(day, state.solved, getAllowedMax());
    if (doorState === "locked") {
      return;
    }

    if (day === game.finalDay && doorState === "solved") {
      renderFinaleView();
    } else if (doorState === "solved") {
      renderSolvedView(question);
    } else {
      renderQuestionView(question);
    }

    if (!elements.taskDialog.open) {
      elements.taskDialog.showModal();
    }

    focusTaskAutofocus();
  }

  function setFinaleMode(active) {
    elements.taskDialog.classList.toggle("dialog--finale", active);
  }

  function createCloseButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dialog__close";
    button.setAttribute("aria-label", "Dialog schließen");
    button.innerHTML = "&times;";
    button.addEventListener("click", closeTask);
    return button;
  }

  function closeTask() {
    if (elements.taskDialog.open) {
      elements.taskDialog.close();
    }
  }

  function focusTaskAutofocus() {
    window.requestAnimationFrame(() => {
      const focusTarget = elements.taskContent.querySelector("[data-autofocus]");
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }

  function createFeedbackElement(id) {
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    if (id) {
      feedback.id = id;
    }
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    return feedback;
  }

  function renderQuestionView(question) {
    setFinaleMode(false);
    elements.taskContent.replaceChildren(createCloseButton());

    const eyebrow = document.createElement("p");
    eyebrow.className = "dialog__eyebrow";
    eyebrow.textContent = `Türchen ${question.day}`;
    elements.taskContent.appendChild(eyebrow);

    const title = document.createElement("h2");
    title.className = "dialog__title";
    title.id = "task-title";
    title.textContent = question.question;
    elements.taskContent.appendChild(title);

    if (question.type === "mc") {
      addIntro("Wähle die richtige Antwort.");
      addMcAnswers(question);
    } else if (question.type === "text") {
      addIntro("Tippe deine Antwort ein — Groß-/Kleinschreibung und Satzzeichen spielen keine Rolle.");
      addTextAnswerForm(question);
    } else if (question.type === "speedclick") {
      addIntro(question.instruction || "Klicke die Symbole in der richtigen Reihenfolge an.");
      addSpeedclickGame(question);
    }
  }

  function addIntro(text) {
    const intro = document.createElement("p");
    intro.className = "dialog__text dialog__text--small";
    intro.textContent = text;
    elements.taskContent.appendChild(intro);
  }

  function addMcAnswers(question) {
    const answers = document.createElement("div");
    answers.className = "answers";
    answers.setAttribute("role", "group");
    answers.setAttribute("aria-labelledby", "task-title");

    question.options.forEach((optionText, index) => {
      const answer = document.createElement("button");
      answer.type = "button";
      answer.className = "answer";
      answer.dataset.index = String(index);
      answer.textContent = optionText;
      if (index === 0) {
        answer.dataset.autofocus = "true";
      }
      answer.addEventListener("click", () => checkMcAnswer(question, index, answer));
      answers.appendChild(answer);
    });

    elements.taskContent.appendChild(answers);
    elements.taskContent.appendChild(createFeedbackElement("task-feedback"));
  }

  function addTextAnswerForm(question) {
    const form = document.createElement("form");
    form.className = "text-form";
    form.noValidate = true;

    const label = document.createElement("label");
    label.className = "field-label";
    label.htmlFor = "text-answer";
    label.textContent = "Deine Antwort";

    const row = document.createElement("div");
    row.className = "text-form__row";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "text-answer";
    input.name = "answer";
    input.className = "text-input";
    input.placeholder = question.placeholder || "Antwort eingeben";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.required = true;
    input.dataset.autofocus = "true";
    input.setAttribute("aria-describedby", "task-feedback");

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "button button--primary";
    submit.textContent = "Prüfen";

    row.append(input, submit);
    form.append(label, row);

    const feedback = createFeedbackElement("task-feedback");
    form.appendChild(feedback);

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!input.value.trim()) {
        feedback.textContent = "Tippe zuerst eine Antwort ein.";
        input.focus();
        return;
      }

      if (game.isCorrectTextAnswer(question, input.value)) {
        handleSolved(question);
        return;
      }

      feedback.textContent = "Nicht ganz — versuch's noch mal!";
      input.classList.remove("text-input--wrong");
      void input.offsetWidth;
      input.classList.add("text-input--wrong");
      input.focus();
      input.select();
    });

    elements.taskContent.appendChild(form);
  }

  function checkMcAnswer(question, index, answerButton) {
    if (game.isCorrectMcAnswer(question, index)) {
      handleSolved(question);
      return;
    }

    const feedback = document.getElementById("task-feedback");
    if (feedback) {
      feedback.textContent = "Nicht ganz — versuch's noch mal!";
    }

    answerButton.classList.remove("answer--wrong");
    void answerButton.offsetWidth;
    answerButton.classList.add("answer--wrong");
    window.setTimeout(() => answerButton.classList.remove("answer--wrong"), 900);
  }

  function addSpeedclickGame(question) {
    const timeLimit = game.getSpeedclickTimeLimit(question);
    const symbolById = new Map(question.symbols.map((symbol) => [symbol.id, symbol]));
    const symbolOrder = game.createSymbolOrder(question.symbols);

    speedclickSession = {
      question,
      progress: 0,
      status: "playing",
      untimed: false,
      timeLimit,
      deadline: 0,
      remainingMs: null,
      timerId: null,
      timerElement: null,
      targetList: null,
      progressElement: null,
      tiles: [],
      feedback: null,
      retryButton: null,
      toggle: null
    };

    const wrapper = document.createElement("div");
    wrapper.className = "speedclick";

    const toolbar = document.createElement("div");
    toolbar.className = "speedclick__toolbar";

    const timer = document.createElement("div");
    timer.className = "speedclick__timer";
    timer.setAttribute("role", "timer");
    timer.setAttribute("aria-label", "Verbleibende Zeit");
    timer.textContent = `${timeLimit} s`;

    const toggleLabel = document.createElement("label");
    toggleLabel.className = "toggle";
    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.id = "speedclick-untimed";
    const toggleText = document.createElement("span");
    toggleText.textContent = "Ohne Zeitlimit";
    toggleLabel.append(toggle, toggleText);

    toolbar.append(timer, toggleLabel);
    wrapper.appendChild(toolbar);

    const target = document.createElement("div");
    target.className = "speedclick__target";
    const targetLabel = document.createElement("p");
    targetLabel.className = "speedclick__label";
    targetLabel.id = "speedclick-target-label";
    targetLabel.textContent = "Reihenfolge";

    const targetList = document.createElement("ol");
    targetList.className = "speedclick__sequence";
    targetList.id = "speedclick-target";
    targetList.setAttribute("aria-labelledby", "speedclick-target-label");

    question.sequence.forEach((symbolId, index) => {
      const symbol = symbolById.get(symbolId);
      if (!symbol) {
        return;
      }

      const item = document.createElement("li");
      item.className = "speedclick__step";
      item.dataset.step = String(index);

      const number = document.createElement("span");
      number.className = "speedclick__step-number";
      number.textContent = String(index + 1);

      const emoji = document.createElement("span");
      emoji.className = "speedclick__step-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = symbol.emoji;

      const label = document.createElement("span");
      label.className = "speedclick__step-label";
      label.textContent = symbol.label;

      item.append(number, emoji, label);
      targetList.appendChild(item);
    });

    target.append(targetLabel, targetList);
    wrapper.appendChild(target);

    const progress = document.createElement("p");
    progress.className = "speedclick__progress";
    progress.id = "speedclick-progress";
    progress.setAttribute("role", "status");
    progress.setAttribute("aria-live", "polite");
    wrapper.appendChild(progress);

    const tiles = document.createElement("div");
    tiles.className = "speedclick__tiles";
    tiles.setAttribute("role", "group");
    tiles.setAttribute("aria-label", "Symbole");

    const tileButtons = [];
    symbolOrder.forEach((symbol) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "speedclick__tile";
      tile.dataset.symbol = symbol.id;
      tile.setAttribute("aria-label", symbol.label);
      if (symbol.id === question.sequence[0]) {
        tile.dataset.autofocus = "true";
      }

      const emoji = document.createElement("span");
      emoji.className = "speedclick__emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = symbol.emoji;

      const name = document.createElement("span");
      name.className = "speedclick__name";
      name.textContent = symbol.label;

      tile.append(emoji, name);
      tile.addEventListener("click", () => handleSpeedclickTile(symbol.id));
      tileButtons.push(tile);
      tiles.appendChild(tile);
    });

    wrapper.appendChild(tiles);

    const feedback = createFeedbackElement("speedclick-feedback");
    wrapper.appendChild(feedback);

    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "button button--primary speedclick__retry";
    retry.textContent = "Nochmal";
    retry.hidden = true;
    retry.addEventListener("click", restartSpeedclick);
    wrapper.appendChild(retry);

    speedclickSession.timerElement = timer;
    speedclickSession.targetList = targetList;
    speedclickSession.progressElement = progress;
    speedclickSession.tiles = tileButtons;
    speedclickSession.feedback = feedback;
    speedclickSession.retryButton = retry;
    speedclickSession.toggle = toggle;

    toggle.addEventListener("change", () => setSpeedclickUntimed(toggle.checked));

    elements.taskContent.appendChild(wrapper);
    updateSpeedclickProgress();
    startSpeedclickTimer();
  }

  function startSpeedclickTimer(remainingMs) {
    const session = speedclickSession;
    if (!session || session.untimed || session.status !== "playing") {
      return;
    }

    stopSpeedclickTimer();
    const duration = Number.isFinite(remainingMs)
      ? Math.max(0, remainingMs)
      : session.timeLimit * 1000;
    session.deadline = Date.now() + duration;
    updateSpeedclickTimer();
    session.timerId = window.setInterval(updateSpeedclickTimer, 250);
  }

  function stopSpeedclickTimer() {
    if (speedclickSession && speedclickSession.timerId !== null) {
      window.clearInterval(speedclickSession.timerId);
      speedclickSession.timerId = null;
    }
  }

  function stopSpeedclickSession() {
    if (speedclickSession) {
      stopSpeedclickTimer();
      speedclickSession = null;
    }
  }

  function updateSpeedclickTimer() {
    const session = speedclickSession;
    if (!session || !session.timerElement) {
      return;
    }

    if (session.untimed) {
      session.timerElement.textContent = "Ohne Zeitlimit";
      session.timerElement.classList.add("is-untimed");
      session.timerElement.classList.remove("is-low");
      return;
    }

    const remaining = Math.max(0, session.deadline - Date.now());
    const seconds = Math.ceil(remaining / 1000);
    session.timerElement.textContent = `${seconds} s`;
    session.timerElement.classList.toggle("is-low", seconds <= 10);
    session.timerElement.classList.remove("is-untimed");

    if (remaining <= 0) {
      expireSpeedclick();
    }
  }

  function expireSpeedclick() {
    const session = speedclickSession;
    if (!session || session.status !== "playing") {
      return;
    }

    stopSpeedclickTimer();
    session.status = "expired";
    session.progress = 0;
    session.remainingMs = 0;
    session.tiles.forEach((tile) => {
      tile.classList.remove("is-used");
      tile.disabled = true;
    });
    session.feedback.textContent = "Die Zeit ist um — versuch's noch mal!";
    session.retryButton.hidden = false;
    session.retryButton.focus();
    session.timerElement.textContent = "0 s";
    session.timerElement.classList.remove("is-low");
    updateSpeedclickProgress();
  }

  function updateSpeedclickProgress() {
    const session = speedclickSession;
    if (!session) {
      return;
    }

    const total = session.question.sequence.length;
    session.progressElement.textContent = `${session.progress} von ${total}`;

    const steps = session.targetList.querySelectorAll(".speedclick__step");
    steps.forEach((step, index) => {
      step.classList.toggle("is-done", index < session.progress);
      const isCurrent = index === session.progress && session.status === "playing";
      step.classList.toggle("is-current", isCurrent);
      if (isCurrent) {
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    });
  }

  function handleSpeedclickTile(symbolId) {
    const session = speedclickSession;
    if (!session || session.status !== "playing") {
      return;
    }

    const tile = session.tiles.find((entry) => entry.dataset.symbol === symbolId);
    if (tile && tile.disabled) {
      return;
    }

    const result = game.advanceSpeedclick(session.question.sequence, session.progress, symbolId);

    if (!result.correct) {
      session.progress = 0;
      session.feedback.textContent = "Daneben! Die Reihenfolge beginnt von vorn.";
      session.tiles.forEach((entry) => {
        entry.classList.remove("is-used");
        entry.disabled = false;
      });
      updateSpeedclickProgress();
      return;
    }

    session.progress = result.progress;
    session.feedback.textContent = "";

    if (tile) {
      tile.classList.add("is-used");
      tile.disabled = true;
    }

    updateSpeedclickProgress();

    if (game.isSpeedclickComplete(session.question.sequence, session.progress)) {
      session.status = "solved";
      stopSpeedclickTimer();
      handleSolved(session.question);
      return;
    }

    focusSpeedclickTarget(session.progress);
  }

  function focusSpeedclickTarget(progress) {
    const session = speedclickSession;
    if (!session) {
      return;
    }

    const symbolId = session.question.sequence[progress];
    const tile = session.tiles.find((entry) => entry.dataset.symbol === symbolId);
    if (tile) {
      tile.focus();
    }
  }

  function setSpeedclickUntimed(untimed) {
    const session = speedclickSession;
    if (!session) {
      return;
    }

    const wasUntimed = session.untimed;

    if (untimed && session.status === "playing" && !wasUntimed) {
      session.remainingMs = Math.max(0, session.deadline - Date.now());
    }

    session.untimed = untimed;

    if (untimed) {
      stopSpeedclickTimer();
      session.timerElement.textContent = "Ohne Zeitlimit";
      session.timerElement.classList.add("is-untimed");
      session.timerElement.classList.remove("is-low");

      if (session.status === "expired") {
        resetSpeedclickExpired(session);
      }
      return;
    }

    session.timerElement.classList.remove("is-untimed");

    if (session.status === "expired") {
      resetSpeedclickExpired(session);
    }

    const remaining = session.remainingMs;
    session.remainingMs = null;
    startSpeedclickTimer(remaining);
  }

  function resetSpeedclickExpired(session) {
    session.status = "playing";
    session.progress = 0;
    session.remainingMs = null;
    session.feedback.textContent = "";
    session.retryButton.hidden = true;
    session.tiles.forEach((tile) => {
      tile.classList.remove("is-used");
      tile.disabled = false;
    });
    updateSpeedclickProgress();
  }

  function restartSpeedclick() {
    const session = speedclickSession;
    if (!session) {
      return;
    }

    session.status = "playing";
    session.progress = 0;
    session.remainingMs = null;
    session.feedback.textContent = "";
    session.retryButton.hidden = true;
    session.tiles.forEach((tile) => {
      tile.classList.remove("is-used");
      tile.disabled = false;
    });
    updateSpeedclickProgress();

    if (session.untimed) {
      session.timerElement.textContent = "Ohne Zeitlimit";
    } else {
      startSpeedclickTimer();
    }

    focusSpeedclickTarget(0);
  }

  function handleSolved(question) {
    stopSpeedclickSession();

    const nextState = callbacks.onSolve(question.day);
    if (!nextState) {
      return;
    }

    state = nextState;
    solvedInDialog = true;
    renderCalendar();

    if (question.day === game.finalDay) {
      renderFinaleView();
      announce("Alle 24 Türchen sind gelöst. Frohe Weihnachten!");
    } else {
      renderRewardView(question);

      const nextDay = game.getNextPlayableDay(state.solved, getAllowedMax());

      if (state.solved.length === game.totalDays) {
        announce("Alle 24 Türchen sind gelöst. Frohe Weihnachten!");
      } else if (nextDay === null) {
        announce(`Türchen ${question.day} gelöst. Für heute bist du fertig.`);
      } else {
        announce(`Türchen ${question.day} gelöst. Türchen ${nextDay} ist jetzt spielbar.`);
      }
    }

    focusTaskAutofocus();
  }

  function renderRewardView(question) {
    setFinaleMode(false);
    elements.taskContent.replaceChildren(createCloseButton());

    const allSolved = state.solved.length === game.totalDays;
    elements.taskContent.appendChild(createRewardPanel(question, {
      heading: allSolved ? "Alle Türchen gelöst!" : "Geschafft!",
      headingId: "task-title",
      buttonLabel: "Weiter",
      onButton: closeTask
    }));
  }

  function renderSolvedView(question) {
    setFinaleMode(false);
    stopSpeedclickSession();
    elements.taskContent.replaceChildren(createCloseButton());

    const eyebrow = document.createElement("p");
    eyebrow.className = "dialog__eyebrow";
    eyebrow.textContent = `Türchen ${question.day} · gelöst`;
    elements.taskContent.appendChild(eyebrow);

    const title = document.createElement("h2");
    title.className = "dialog__title";
    title.id = "task-title";
    title.textContent = question.question;
    elements.taskContent.appendChild(title);

    if (question.type === "mc") {
      renderStaticMcAnswers(question);
    } else if (question.type === "text") {
      renderStaticTextAnswer(question);
    } else if (question.type === "speedclick") {
      const note = document.createElement("p");
      note.className = "dialog__text";
      note.textContent = "Du hast alle Symbole in der richtigen Reihenfolge angeklickt.";
      elements.taskContent.appendChild(note);
    }

    elements.taskContent.appendChild(createRewardPanel(question, {
      heading: `Türchen ${question.day} — gelöst`,
      buttonLabel: "Schließen",
      onButton: closeTask,
      compact: true
    }));
  }

  function renderStaticMcAnswers(question) {
    const answers = document.createElement("div");
    answers.className = "answers answers--static";
    answers.setAttribute("role", "group");
    answers.setAttribute("aria-label", "Antworten");

    question.options.forEach((optionText, index) => {
      const answer = document.createElement("div");
      answer.className = "answer answer--static";
      if (index === question.correctIndex) {
        answer.classList.add("answer--correct");
      }

      const text = document.createElement("span");
      text.textContent = optionText;
      answer.appendChild(text);

      if (index === question.correctIndex) {
        const tag = document.createElement("span");
        tag.className = "answer__tag";
        tag.textContent = "Richtig";
        answer.appendChild(tag);
      }

      answers.appendChild(answer);
    });

    elements.taskContent.appendChild(answers);
  }

  function renderStaticTextAnswer(question) {
    const answers = document.createElement("div");
    answers.className = "answers answers--static";
    answers.setAttribute("role", "group");
    answers.setAttribute("aria-label", "Antworten");

    const answer = document.createElement("div");
    answer.className = "answer answer--static answer--correct";

    const text = document.createElement("span");
    text.textContent = `Richtige Antwort: ${question.answers[0]}`;
    answer.appendChild(text);

    const tag = document.createElement("span");
    tag.className = "answer__tag";
    tag.textContent = "Richtig";
    answer.appendChild(tag);

    answers.appendChild(answer);
    elements.taskContent.appendChild(answers);
  }

  function createRewardPanel(question, options) {
    const panel = document.createElement("div");
    panel.className = `reward reward--${question.rewardAnimation || "sparkle"}`;
    if (options.compact) {
      panel.classList.add("reward--compact");
    }

    const burst = document.createElement("div");
    burst.className = "reward__burst";
    burst.setAttribute("aria-hidden", "true");
    createParticles(burst);
    panel.appendChild(burst);

    const emoji = document.createElement("div");
    emoji.className = "reward__emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = question.rewardEmoji || "🎁";
    panel.appendChild(emoji);

    const heading = document.createElement(options.headingId ? "h2" : "p");
    heading.className = "reward__title";
    if (options.headingId) {
      heading.id = options.headingId;
    }
    heading.textContent = options.heading;
    panel.appendChild(heading);

    const text = document.createElement("p");
    text.className = "reward__text";
    text.textContent = question.reward;
    panel.appendChild(text);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button--primary";
    button.textContent = options.buttonLabel;
    button.dataset.autofocus = "true";
    button.addEventListener("click", options.onButton);
    panel.appendChild(button);

    return panel;
  }

  function createParticles(container) {
    for (let index = 0; index < 14; index += 1) {
      const particle = document.createElement("span");
      particle.className = "reward__particle";
      particle.style.setProperty("--left", `${Math.random() * 100}%`);
      particle.style.setProperty("--tx", `${Math.round((Math.random() * 2 - 1) * 130)}px`);
      particle.style.setProperty("--ty", `${Math.round((Math.random() * 2 - 1) * 100)}px`);
      particle.style.setProperty("--drift", `${Math.round((Math.random() * 2 - 1) * 50)}px`);
      particle.style.setProperty("--delay", `${(Math.random() * 0.5).toFixed(2)}s`);
      particle.style.setProperty("--size", `${(Math.random() * 6 + 4).toFixed(1)}px`);
      container.appendChild(particle);
    }
  }

  function renderFinaleView() {
    setFinaleMode(true);
    stopSpeedclickSession();
    clearFinaleTimers();
    elements.taskContent.replaceChildren(createCloseButton());

    const finale = document.createElement("div");
    finale.className = "finale";

    const snow = document.createElement("div");
    snow.className = "finale__snow";
    snow.setAttribute("aria-hidden", "true");
    createFinaleSnow(snow);
    finale.appendChild(snow);

    const ornaments = document.createElement("div");
    ornaments.className = "finale__ornaments";
    ornaments.setAttribute("aria-hidden", "true");
    createFinaleOrnaments(ornaments);
    finale.appendChild(ornaments);

    const scene = document.createElement("div");
    scene.className = "finale__scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = FINALE_TREE_SVG;
    finale.appendChild(scene);

    const message = document.createElement("div");
    message.className = "finale__message";

    const kicker = document.createElement("p");
    kicker.className = "finale__kicker";
    kicker.textContent = "Türchen 24";

    const title = document.createElement("h2");
    title.className = "finale__title";
    title.id = "task-title";
    title.textContent = "Frohe Weihnachten!";

    const text = document.createElement("p");
    text.className = "finale__text";
    text.textContent = "Du hast alle 24 Türchen geöffnet. Genieße die Festtage im Kerzenschein.";

    message.append(kicker, title, text);
    finale.appendChild(message);

    const skip = document.createElement("button");
    skip.type = "button";
    skip.className = "button button--primary finale__skip";
    skip.textContent = "Weiter";
    skip.dataset.autofocus = "true";
    skip.addEventListener("click", closeTask);
    finale.appendChild(skip);

    elements.taskContent.appendChild(finale);
    startFinalePhases();
  }

  function startFinalePhases() {
    const finale = elements.taskContent.querySelector(".finale");
    if (!finale) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      finale.classList.add("finale--static", "finale--phase-3");
      return;
    }

    finale.classList.add("finale--phase-1");
    finaleTimers.push(window.setTimeout(() => finale.classList.add("finale--phase-2"), 4000));
    finaleTimers.push(window.setTimeout(() => {
      finale.classList.add("finale--phase-3");
      announce("Frohe Weihnachten!");
    }, 10000));
    finaleTimers.push(window.setTimeout(() => finale.classList.add("finale--settled"), 13000));
  }

  function clearFinaleTimers() {
    finaleTimers.forEach((timer) => window.clearTimeout(timer));
    finaleTimers = [];
  }

  function createFinaleSnow(container) {
    for (let index = 0; index < 36; index += 1) {
      const flake = document.createElement("span");
      flake.className = "finale__flake";
      flake.style.setProperty("--left", `${Math.random() * 100}%`);
      flake.style.setProperty("--size", `${(Math.random() * 4 + 2).toFixed(1)}px`);
      flake.style.setProperty("--duration", `${(Math.random() * 7 + 6).toFixed(1)}s`);
      flake.style.setProperty("--delay", `${(Math.random() * 8).toFixed(1)}s`);
      flake.style.setProperty("--drift", `${Math.round((Math.random() * 2 - 1) * 60)}px`);
      container.appendChild(flake);
    }
  }

  function createFinaleOrnaments(container) {
    const colors = ["#d9a441", "#f2c86b", "#b5453c", "#f7edda", "#3f7d5c"];

    for (let index = 0; index < 12; index += 1) {
      const ornament = document.createElement("span");
      ornament.className = "finale__ornament";
      ornament.style.setProperty("--left", `${Math.random() * 100}%`);
      ornament.style.setProperty("--size", `${Math.round(Math.random() * 10 + 8)}px`);
      ornament.style.setProperty("--delay", `${(Math.random() * 8).toFixed(1)}s`);
      ornament.style.setProperty("--duration", `${(Math.random() * 5 + 7).toFixed(1)}s`);
      ornament.style.setProperty("--sway", `${Math.round((Math.random() * 2 - 1) * 40)}px`);
      ornament.style.setProperty("--color", colors[index % colors.length]);
      container.appendChild(ornament);
    }
  }

  function openResetDialog() {
    if (!elements.resetDialog.open) {
      elements.resetDialog.showModal();
    }

    window.requestAnimationFrame(() => elements.resetCancel.focus());
  }

  function confirmReset() {
    stopSpeedclickSession();
    clearFinaleTimers();
    setFinaleMode(false);

    state = callbacks.onReset();
    renderCalendar();
    elements.resetDialog.close();
    focusDoor(game.getNextPlayableDay(state.solved, getAllowedMax()));
    announce("Fortschritt zurückgesetzt. Die Türchen wurden neu gemischt.");
    scrollCurrentIntoView(false);
  }

  function announce(message) {
    const region = elements.taskDialog.open
      ? elements.taskLive
      : elements.resetDialog.open
        ? elements.resetLive
        : elements.liveRegion;

    window.clearTimeout(announceTimer);
    region.textContent = "";
    announceTimer = window.setTimeout(() => {
      region.textContent = message;
    }, 60);
  }

  function createSnow() {
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const count = isMobile ? 38 : 54;
    const maxSize = isMobile ? 7 : 8;

    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      const size = Math.random() * (maxSize - 3) + 3;

      flake.style.setProperty("--left", `${(Math.random() * 100).toFixed(2)}%`);
      flake.style.setProperty("--size", `${size.toFixed(1)}px`);
      flake.style.setProperty("--duration", `${(Math.random() * 14 + 12).toFixed(1)}s`);
      flake.style.setProperty("--delay", `${(-Math.random() * 10).toFixed(1)}s`);
      flake.style.setProperty("--drift", `${Math.round((Math.random() * 2 - 1) * 80)}px`);
      flake.style.setProperty("--opacity", `${(0.65 + Math.random() * 0.3).toFixed(2)}`);
      elements.snow.appendChild(flake);
    }
  }

  function scrollCurrentIntoView(animate) {
    if (!window.matchMedia("(max-width: 760px)").matches) {
      return;
    }

    const current = elements.grid.querySelector(".door--current");
    if (!current) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    current.scrollIntoView({
      block: "nearest",
      behavior: animate && !reduceMotion ? "smooth" : "auto"
    });
  }

  Advent.ui = { init, showStorageNotice, setDateLock };
})(window.Advent);
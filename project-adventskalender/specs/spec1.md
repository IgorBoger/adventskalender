# Spec 1 — Adventskalender-Quiz: Projekt- & Setup-Entscheidungen

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet (Runde 1 abgeschlossen, Frontier noch offen)
- **Quelle:** `projektbeschreibung/adventskalender-plan.md`

## Ausgangslage

Im Repository lagen drei vorbereitete Pläne: Adventskalender-Quiz, Sylvester-Feuerwerk-Batterie und tres. Es existierte noch kein Projektordner, und das Repository war kein Git-Repository. Die erste Grill-Runde klärt daher die grundlegende Projekt-, Stack-, Umfangs- und Setup-Entscheidung, bevor inhaltliche Designfragen angegangen werden.

## Design-Tree dieser Runde

### Q1 — Projektwahl

**Frage:** Welcher der drei Pläne soll gehärtet und gebaut werden?

**Empfohlene Antwort:** Adventskalender-Quiz — terminlich passend (12. Dezember), klar umrissene Mechanik, in 2–3 h vorzeigbar.

**Antwort des Nutzers:** Adventskalender-Quiz.

### Q2 — Stack & Erfahrungslevel

**Frage:** Womit soll gebaut werden — HTML/CSS/JS ohne Build-Schritt, Vite + TypeScript, Angular oder Django?

**Empfohlene Antwort:** HTML/CSS/JS ohne Build-Schritt; robusteste Wahl für den Workshop.

**Antwort des Nutzers:** HTML, CSS und JavaScript. Frontend-Erfahrung vorhanden.

### Q3 — Umfang

**Frage:** Nur die Pflicht-Epics 1 + 2 oder zusätzlich das optionale Epic 3 (Accounts/Profile über Backend)?

**Empfohlene Antwort:** Nur Epic 1 + 2; über Epic 3 erst nach dem Review von Epic 2 entscheiden (ggf. über `/plan-custom-epic`).

**Antwort des Nutzers:** Nur Epic 1 und Epic 2.

### Q4 — Git-Setup

**Frage:** Das Repository hatte kein `.git`, `CLAUDE.md` schreibt aber einen Branch-Workflow vor. Soll Git initialisiert werden?

**Empfohlene Antwort:** Ja, `git init` + Initial-Commit, damit `/implement-spec` Feature-Branches und Epic-Merges sauber fahren kann.

**Antwort des Nutzers:** Ja, Git initialisieren und Initial-Commit erstellen.

## Beschlüsse

- **Projekt:** Adventskalender-Quiz.
- **Projektordner:** `project-adventskalender/` (wird mit dieser Spec angelegt).
- **Stack:** reines HTML/CSS/JS, kein Build-Schritt, kein TypeScript, kein Angular.
- **Umfang:** ausschließlich Epic 1 (Kalender & Quiz-Kern) und Epic 2 (Datums-Logik, Mini-Games, Finale). Epic 3 (Accounts/Profile) ist ausdrücklich nicht Teil des Auftrags.
- **Git:** Repository wurde am 2026-12-12 auf `main` initialisiert; Initial-Commit `022348c` (`chore: initialize repository`). Ab der Umsetzung gilt der Branch-Workflow aus `CLAUDE.md`.
- **Workshop-Leitplanken:** Umsetzung erfolgt autonom über `/implement-spec`; nach dem Start werden offene Punkte nicht mehr erfragt, sondern im Zweifel als ADR dokumentiert.

## Frontier / Nächste Runde

Folgende Entscheidungen hängen an den Beschlüssen dieser Runde und sind noch offen:

1. Anordnung der Türchen im Grid (geordnet vs. gemischt, Stabilität der Mischung).
2. Form und Darstellung der kleinen Belohnung je Türchen.
3. Optische Design-Richtung des Kalenders (Stil, Farbwelt, Assets, Sound).
4. Datenquelle der 24 Aufgaben (`questions.js` vs. `json-server`).
5. Inhalte: echte, kuratierte Weihnachtsaufgaben vs. Platzhalter.
6. Konkretes Mini-Game für den `speedclick`-Typ (Mechanik, Zeitlimit, Accessibility).
7. Finale: Umfang/Phasen — und ob Türchen 24 erst eine Aufgabe enthält.
8. Verhalten nach dem Finale und Ausgestaltung von Reset/Replay.
9. Aktivierung der Datums-Logik (`DATE_LOCK_ENABLED` als Konstante vs. UI-Schalter).

## Änderungsprotokoll

| Spec | Runde | Inhalt | Status |
| --- | --- | --- | --- |
| `spec1.md` | 1 | Projektwahl, Stack, Umfang, Git-Setup | Antworten eingearbeitet |
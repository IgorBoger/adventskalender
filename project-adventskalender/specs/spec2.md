# Spec 2 — Adventskalender-Quiz: Gestaltung, Daten & Spielverhalten

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet (Runde 2 abgeschlossen, Frontier noch offen)
- **Quelle:** `spec1.md`

## Ausgangslage

Runde 1 hat Projekt, Stack, Umfang und Git-Setup festgelegt: Adventskalender-Quiz, reines HTML/CSS/JS ohne Build-Schritt, nur Epic 1 + 2, Git initialisiert. Diese Runde klärt die sichtbare Gestaltung, die Datenquelle, die Inhalte und das Spielverhalten.

## Design-Tree dieser Runde

### Q1 — Grid-Anordnung

**Frage:** Türchen geordnet 1–24 oder gemischt? Falls gemischt: fix oder bei jedem Reload neu?

**Empfohlene Antwort:** Gemischt, einmal fix in `localStorage` gespeichert; Reset mischt neu; aktuelles Türchen hervorgehoben; Tastatur-Reihenfolge numerisch.

**Antwort des Nutzers:** Ja, Türchen gemischt und Anordnung dauerhaft speichern.

### Q2 — Kleine Belohnung

**Frage:** Nur Text/Emoji, Text + Micro-Animation oder zusätzlich Bilder?

**Empfohlene Antwort:** Individueller Text + Emoji + kleine CSS-Micro-Animation, im Erfolgszustand des Aufgaben-Dialogs mit „Weiter"-Button.

**Antwort des Nutzers:** B — individuelle Belohnungen mit Animationen.

### Q3 — Design-Richtung

**Frage:** Gemütlich-nordisch, verspielt-cartoon oder elegant-minimal?

**Empfohlene Antwort:** Gemütlich-nordisch (Tannengrün/Nachtblau, Creme, Gold, Schnee, Scherenschnitt-Anmutung), inline CSS/SVG, keine externen Assets, kein Sound.

**Antwort des Nutzers:** A — gemütlich-nordisches Weihnachtsdesign.

### Q4 — Datenquelle

**Frage:** `questions.js` ohne Server oder `json-server` + `fetch`?

**Empfohlene Antwort:** `data/questions.js` als klassisches Script; kein Server, direkt öffnbar, Daten dennoch von der UI-Logik getrennt.

**Antwort des Nutzers:** A — `questions.js` ohne zusätzlichen Server.

### Q5 — Inhalte

**Frage:** Echte kuratierte Weihnachtsaufgaben oder Platzhalter?

**Empfohlene Antwort:** 24 echte, familienfreundliche Aufgaben auf Deutsch mit eindeutigen Lösungen.

**Antwort des Nutzers:** A — 24 echte Weihnachtsaufgaben auf Deutsch.

### Q6 — Speedclick-Mini-Game

**Frage:** Reihenfolge ohne Zeitlimit, reines Zeitspiel oder Reihenfolge mit optionalem Zeitlimit?

**Empfohlene Antwort:** Reihenfolge-Spiel mit großzügigem 60-s-Limit plus sichtbarem Schalter „Ohne Zeitlimit"; Tastaturbedienung; laut Empfehlung genau ein Türchen.

**Antwort des Nutzers:** C — Reihenfolge-Spiel mit optionalem Zeitlimit.

### Q7 — Finale & Türchen 24

**Frage:** Hat Türchen 24 zuerst eine Aufgabe? Wie opulent ist das Finale?

**Empfohlene Antwort:** Ja, letzte Aufgabe, danach dreiphasiges Overlay (~12–15 s: Lichter, Schnee/Kugeln, Gruß), überspringbar, `prefers-reduced-motion`-Variante, ohne Canvas und ohne Sound.

**Antwort des Nutzers:** Ja, letzte Aufgabe in Türchen 24 und anschließend Weihnachtsfinale.

### Q8 — Nach dem Finale & Reset

**Frage:** Was passiert nach dem Finale, und wie wird zurückgesetzt?

**Empfohlene Antwort:** Kalender bleibt gelöst; gelöste Türchen wieder öffnbar (Türchen 24 wiederholt das Finale); „Neu starten" im Header mit Bestätigungsdialog; Reset löscht Fortschritt und mischt neu; kein Auto-Reset.

**Antwort des Nutzers:** Ja, Fortschritt speichern und Neustart mit Bestätigung.

### Q9 — Datums-Logik aktivieren

**Frage:** Konstante, UI-Schalter oder URL-Override?

**Empfohlene Antwort:** `DATE_LOCK_ENABLED = false` in `config.js`, kein sichtbarer Schalter, zusätzlich `?dateLock=1` zum Testen; vor dem 1.12. alles verriegelt, 1.–24.12. nur Tage ≤ heute mit Nachhol-Logik, nach dem 24.12. alle nachholbar.

**Antwort des Nutzers:** Ja, `DATE_LOCK_ENABLED = false` und URL-Override zum Testen.

## Beschlüsse

- **Grid:** Visuell gemischte Türchen, Permutation dauerhaft in `localStorage`; Reset erzeugt eine neue Mischung. Tastatur-Reihenfolge bleibt 1→24. Aktuelles Türchen wird hervorgehoben und mit „Weiter zu Türchen N" benannt.
- **Belohnungen:** Individuell je Türchen (`reward`-Text + Emoji + Micro-Animation), angezeigt im Erfolgszustand des Aufgaben-Dialogs; kein separater Toast; weiter erst per „Weiter"-Button.
- **Design:** Gemütlich-nordisch; Tannengrün/Nachtblau, Creme, warmes Gold, Schnee, Scherenschnitt-Anmutung. Alle Assets inline (CSS/SVG), keine externen Bilder/Fonts, kein Sound. Header-Arbeitstitel: „Weihnachtskalender".
- **Daten:** `data/questions.js` als klassisches Script mit globaler Konstante; kein `json-server`, kein `fetch`, kein Build-Schritt. `index.html` bleibt direkt öffnbar.
- **Inhalte:** 24 echte, familienfreundliche deutsche Weihnachtsaufgaben mit eindeutigen Lösungen; Inhalte als Daten austauschbar.
- **Mini-Game:** Ein Reihenfolge-Spiel mit 60-s-Limit und sichtbarem „Ohne Zeitlimit"-Schalter; per Tastatur bedienbar.
- **Finale:** Türchen 24 enthält eine letzte Aufgabe; danach dreiphasiges Finale (~12–15 s), überspringbar, mit Reduced-Motion-Variante, ohne Canvas und ohne Sound.
- **Nach dem Finale:** Kalender bleibt vollständig gelöst; alle gelösten Türchen wieder öffnbar; Türchen 24 wiederholt das Finale; „Neu starten" mit Bestätigungsdialog löscht Fortschritt und mischt neu.
- **Datums-Logik:** `DATE_LOCK_ENABLED = false` in `config.js`; Test-/Demo-Override `?dateLock=1`; Nachhol-Logik gemäß Plan; nach dem 24.12. alle Türchen nachholbar.

## Frontier / Nächste Runde

Noch offen bzw. durch diese Runde präzisierungsbedürftig:

1. **Textantworten:** Wie werden Antworten verglichen (Normalisierung, mehrere akzeptierte Schreibweisen)?
2. **Falschantwort-Feedback:** Nur freundlicher Standardhinweis oder zusätzlich inhaltliche Hinweise nach mehreren Fehlversuchen?
3. **Aufgaben-Mix & Verteilung:** Widerspruch zwischen Q5 (2 `speedclick`-Türchen) und Q6 (1 Türchen) auflösen; welche Türchen bekommen `text`/`speedclick`; Schwierigkeitskurve.
4. **Responsive Layout:** Wie verhält sich das unregelmäßige Grid auf kleinen Bildschirmen?

## Änderungsprotokoll

| Spec | Runde | Inhalt | Status |
| --- | --- | --- | --- |
| `spec1.md` | 1 | Projektwahl, Stack, Umfang, Git-Setup | Antworten eingearbeitet |
| `spec2.md` | 2 | Grid, Belohnungen, Design, Daten, Inhalte, Mini-Game, Finale, Reset, Datums-Toggle | Antworten eingearbeitet |
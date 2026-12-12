# Spec 3 — Adventskalender-Quiz: Antwortprüfung, Aufgaben-Mix & Responsive

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen — Frontier leer
- **Quelle:** `spec2.md`

## Ausgangslage

Runde 2 hat Grid, Belohnungen, Design, Datenquelle, Inhalte, Mini-Game, Finale, Reset und Datums-Toggle festgelegt. Offen waren noch die Antwortprüfung bei Texteingaben, das Falschantwort-Feedback, die Verteilung der Aufgabentypen (inkl. Auflösung des Widerspruchs 1 vs. 2 `speedclick`-Türchen) sowie das mobile Layout.

## Design-Tree dieser Runde

### Q1 — Textantworten

**Frage:** Wie tolerant soll der Vergleich bei `text`-Aufgaben sein — eine kanonische Antwort, mehrere akzeptierte Antworten oder Fuzzy-Matching?

**Empfohlene Antwort:** Mehrere akzeptierte Antworten pro Türchen (`answers: []`) plus Normalisierung; kein Fuzzy-Matching.

**Antwort des Nutzers:** B — mehrere gültige Textantworten zulassen.

### Q2 — Falschantwort-Feedback

**Frage:** Freundlicher Standardhinweis, zusätzlicher Tipp nach zwei Fehlversuchen oder sofortige Lösungsanzeige?

**Empfohlene Antwort:** Freundlicher Standardhinweis („Nicht ganz — versuch's noch mal!"), unbegrenzte Versuche, kein inhaltlicher Tipp.

**Antwort des Nutzers:** A — freundlicher Hinweis bei falscher Antwort, unbegrenzte Versuche.

### Q3 — Aufgaben-Mix & Verteilung

**Frage:** Wie viele Türchen nutzen welchen Typ, und wie sind sie verteilt? (Auflösung des Widerspruchs aus Runde 2.)

**Empfohlene Antwort:** 18 `mc` + 4 `text` + 2 `speedclick`; `text` bei 5, 10, 16, 21; `speedclick` bei 12 und 23; alle übrigen inkl. Türchen 24 sind `mc`; Schwierigkeit steigt behutsam an.

**Antwort des Nutzers:** 18 Multiple-Choice, 4 Textaufgaben und 2 Speedclick-Spiele.

### Q4 — Responsive Layout

**Frage:** Wie verhält sich das unregelmäßige Grid auf kleinen Bildschirmen?

**Empfohlene Antwort:** Mobil ein kompaktes 3-Spalten-Raster mit einzelnen größeren Kacheln, Türchen 24 überspannt 2×2; Touch-Ziele ≥ 44×44 px; aktuelles Türchen scrollt in den sichtbaren Bereich; Desktop passt ohne Scrollen auf einen Screen.

**Antwort des Nutzers:** C — mobil ein 3-Spalten-Raster, Türchen 24 größer darstellen.

## Beschlüsse

- **Textantworten:** Pro Türchen ein `answers`-Array mit mehreren gültigen Schreibweisen. Vergleich normalisiert: Groß-/Kleinschreibung, führende/abschließende und mehrfache Leerzeichen, Satzzeichen sowie `ä/ae`, `ö/oe`, `ü/ue`, `ß/ss` werden ignoriert. **Kein Fuzzy-Matching.**
- **Falschantwort-Feedback:** Einheitlicher, freundlicher Hinweis; unbegrenzte Wiederholungsversuche; keine inhaltlichen Tipps und keine Lösungsanzeige.
- **Aufgaben-Mix (verbindlich):**
  - 18 × `mc`
  - 4 × `text` — Türchen 5, 10, 16, 21
  - 2 × `speedclick` — Türchen 12 und 23
  - Türchen 24 ist eine `mc`-Abschlussfrage vor dem Finale.
  - Schwierigkeit steigt behutsam an; alle Lösungen bleiben eindeutig und familienfreundlich.
- **Responsive:**
  - Mobil: 3-Spalten-Raster, unregelmäßig, Türchen 24 in 2×2.
  - Touch-Ziele mindestens 44×44 px.
  - Aktuelles Türchen wird beim Laden in den sichtbaren Bereich gescrollt.
  - Desktop: Kalender passt auf üblichen Auflösungen ohne Scrollen auf einen Screen.
- **Visuelle Referenzen:** Keine vom Nutzer genannt; Umsetzung frei im Rahmen der Richtung „gemütlich-nordisch" aus `spec2.md`.
- **Bewusst der Umsetzung überlassen** (technische Details, im Zweifel als ADR dokumentiert): Datei- und Funktionsstruktur, `localStorage`-Schema und Fehlerbehandlung, Fokus-Management und Dialog-Technik, Timer-Verhalten bei Tab-Wechsel/Timeout, Browser-Support (moderne Evergreen-Browser), konkrete Partikel-/Animationswerte.

## Frontier / Nächste Runde

**Leer.** Alle im Plan markierten offenen Punkte sowie die sich daraus ergebenden Design-Entscheidungen sind entschieden. Die verbleibenden Fragen sind reine Implementierungsdetails gemäß `CLAUDE.md` („sicher, skalierbar und wartbar vor schnell") und werden während `/implement-spec` eigenständig bzw. per ADR geklärt.

## Änderungsprotokoll

| Spec | Runde | Inhalt | Status |
| --- | --- | --- | --- |
| `spec1.md` | 1 | Projektwahl, Stack, Umfang, Git-Setup | Antworten eingearbeitet |
| `spec2.md` | 2 | Grid, Belohnungen, Design, Daten, Inhalte, Mini-Game, Finale, Reset, Datums-Toggle | Antworten eingearbeitet |
| `spec3.md` | 3 | Textantworten, Feedback, Aufgaben-Mix, Responsive | Abgeschlossen, Frontier leer |
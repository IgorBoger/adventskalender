# 🎄 Weihnachtskalender

Digitaler Adventskalender mit 24 gemischten Türchen, weihnachtlichen Rätseln, zwei Speedclick-Spielen,
individuellen Belohnungen, gespeichertem Fortschritt und einem großen Weihnachtsfinale.

**Status:** Epic 1 und Epic 2 umgesetzt und reviewt (Kalender-Kern, Datums-Logik, Text-/Speedclick-
Aufgaben und Finale). Das Projekt ist für die GitHub-Pages-Veröffentlichung vorbereitet.

## Starten

Der Kalender braucht keinen Build-Schritt und keine externen Abhängigkeiten.

**Variante 1 — direkt öffnen:** `index.html` im Browser öffnen. Das funktioniert sofort; die
Fortschrittsspeicherung über `localStorage` kann bei `file://` je nach Browser eingeschränkt sein.

**Variante 2 — lokaler Server (empfohlen, für zuverlässige Persistenz):**

```bash
cd project-adventskalender
node serve.js
```

Danach `http://localhost:8080` öffnen. Der Server nutzt nur Node-Bordmittel und braucht keine
zusätzlichen Pakete. Alternativ kann jeder andere statische Server genutzt werden.

## Kurztest

1. Beim ersten Laden ist nur **Türchen 1** spielbar; alle anderen sind verriegelt.
2. Türchen 1 öffnen und eine **falsche** Antwort wählen → freundlicher Hinweis, Türchen bleibt offen.
3. Die **richtige** Antwort wählen → Belohnung erscheint, Türchen 2 wird spielbar.
4. Seite neu laden → Fortschritt und Türchen-Mischung bleiben erhalten.
5. **„Neu starten"** → Bestätigung → Fortschritt ist gelöscht, Türchen werden neu gemischt.
6. Türchen 5, 10, 16 und 21 sind **Texteingaben**; Türchen 12 und 23 sind **Speedclick-Reihenfolgespiele**.
7. Türchen 24 löst das **dreiphasige Weihnachtsfinale** aus (überspringbar per „Weiter" oder Escape; mit
   statischer Variante bei `prefers-reduced-motion`).

## Datums-Modus testen

Standardmäßig ist `dateLockEnabled: false` — alle Türchen sind sequenziell spielbar. Über URL-Parameter
lässt sich der Adventsmodus testen:

- `?dateLock=1` — Adventsmodus mit dem echten heutigen Datum
- `?dateLock=1&date=2026-12-10` — simulierter 10. Dezember (Debug-Hilfe)
- `?dateLock=1&date=2026-11-30` — vor dem 1. Dezember, alle Türchen verriegelt
- `?dateLock=1&date=2026-12-25` — nach Heiligabend, alle Türchen nachholbar

`?dateLock=0` erzwingt den rein sequenziellen Modus. Der Parameter `date` ist nur für Tests gedacht und
wird nicht im UI angezeigt.

## Tests

```bash
cd project-adventskalender
node --test tests/*.test.js
```

Getestet werden Türchen-Mischung, Freischalt- und Datumslogik, Antwortnormalisierung, Speedclick-Zustände,
Fragedaten, Zustandssanitisierung und Persistenz.

## Epic 2 im Detail

- **Textaufgaben:** Mehrere gültige Schreibweisen pro Türchen; der Vergleich ignoriert Groß-/Kleinschreibung,
  Leerzeichen, Satzzeichen sowie `ä/ae`, `ö/oe`, `ü/ue`, `ß/ss`. Kein Fuzzy-Matching.
- **Speedclick:** Zielreihenfolge sichtbar, Symbole werden gemischt angeklickt; 60 Sekunden Zeitlimit mit
  sichtbarem Schalter „Ohne Zeitlimit"; bei Ablauf bleibt das Türchen offen und ein erneuter Versuch ist möglich.
- **Finale:** Baum/Lichter → Schnee und fallende Kugeln → „Frohe Weihnachten"; ohne Canvas, ohne Sound,
  jederzeit überspringbar und mit Reduced-Motion-Variante.

## Struktur

```
project-adventskalender/
├── index.html
├── favicon.svg              # Weihnachtsbaum-Favicon
├── serve.js                 # lokaler Static-Server ohne Abhängigkeiten
├── css/styles.css
├── data/questions.js        # 24 Aufgaben (mc / text / speedclick)
├── js/
│   ├── config.js            # Konstanten
│   ├── game.js              # Spiellogik (testbar, DOM-frei)
│   ├── storage.js           # localStorage + Sanitisierung
│   ├── ui.js                # Rendering, Dialoge, Fokus
│   └── main.js              # Verdrahtung
├── tests/                   # Node-Tests für Logik, Daten und Persistenz
├── docs/adr/                # Architektur-Entscheidungen
├── specs/                   # gehärtete Grill-Protokolle
└── CHANGELOG.md
```

Sichtbare Texte sind Deutsch, Code und Bezeichner Englisch.
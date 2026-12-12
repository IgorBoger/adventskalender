# 0006 - Text- und Speedclick-Mini-Games: reine Logik, UI verantwortet die Zeit

## Status

Akzeptiert

## Kontext

Epic 2 ergänzt vier Texteingaben (Türchen 5, 10, 16, 21) und zwei Speedclick-Reihenfolgespiele
(Türchen 12, 23). Die Aufgaben müssen sich über die gemeinsame Lösungs-/Freischaltlogik einfügen,
testbar bleiben und die Accessibility-Vorgaben erfüllen (Tastatur, optionales Zeitlimit).

## Entscheidung

- **Textantworten:** Jede Aufgabe trägt ein `answers`-Array mit mehreren gültigen Schreibweisen.
  Der Vergleich normalisiert Groß-/Kleinschreibung, Leerzeichen, Satzzeichen sowie
  `ä/ae`, `ö/oe`, `ü/ue`, `ß/ss`. Kein Fuzzy-Matching. Die Normalisierung und der Vergleich liegen
  als reine Funktionen in `game.js`.
- **Speedclick:** Die Aufgaben sind datengetrieben (`symbols`, `sequence`, `timeLimitSeconds`).
  Die reine Logik in `game.js` kennt nur Fortschritt, richtigen/falschen Schritt und Abschluss.
  Der Timer und die Darstellung liegen in `ui.js`.
- **Zeitlimit:** Standard sind 60 Sekunden; ein sichtbarer Schalter „Ohne Zeitlimit" deaktiviert den
  Timer. Bei Ablauf wird die Reihenfolge zurückgesetzt, das Türchen bleibt offen und ein erneuter
  Versuch ist möglich. Der Schalter ist die zugängliche Alternative zum Zeitdruck.
- **Reihenfolge:** Die Zielreihenfolge wird sichtbar und als geordnete Liste zugänglich angezeigt;
  gespielt wird auf einem separat gemischten Feld derselben Symbole. Jedes Symbol kommt in der
  Zielreihenfolge genau einmal vor; ein Fehlklick setzt den Fortschritt zurück.

## Konsequenzen

- Beide Mini-Games nutzen dieselbe `gelöst`/`nicht gelöst`-Schnittstelle wie die MC-Fragen.
- Die Logik ist ohne DOM und ohne Timer testbar; die zeitabhängige Darstellung bleibt bewusst in der UI.
- `prefers-reduced-motion` und das untimed-Modus-Angebot erfüllen die Accessibility-Vorgaben.
- Weitere Speedclick-Türchen benötigen nur neue Daten, keinen neuen Code.
# 0005 - Datums-Freischaltung: Adventsmodus, Nachhol-Logik und Test-Overrides

## Status

Akzeptiert

## Kontext

Epic 2 ergänzt die Datums-Freischaltung. Vorgaben: `DATE_LOCK_ENABLED = false` als Standard,
URL-Override `?dateLock=1` zum Testen, sequenzielle Freischaltung mit Nachhol-Logik, zukünftige
Türchen bleiben verriegelt. Offen waren der Umgang mit Monaten außerhalb des Dezembers, der Umgang
mit nachträglicher Spielbarkeit und die Art der Datums-Simulation für Tests.

## Entscheidung

Die Datums-Logik ist **dezember-zentriert** und wird in reinen Funktionen in `game.js` berechnet:

- **Dezember 1–24:** Ein Türchen für Tag *D* ist spielbar, wenn *D ≤ heutiger Tag* ist. Die
  Freischaltung bleibt sequenziell: das nächste ungelöste Türchen bis heute ist das aktuelle Türchen;
  verpasste Tage lassen sich der Reihe nach nachholen. Zukünftige Türchen (> heute) bleiben verriegelt.
- **Dezember 25–31:** Alle 24 Türchen sind nachholbar (sequenziell).
- **Alle anderen Monate:** Vor dem nächsten 1. Dezember — alle Türchen verriegelt. Das Kalenderjahr
  wird nicht gespeichert; die Regel ist bewusst saisonal und nicht als ganzjähriger Nachhol-Modus
  gedacht.

Aktivierung:

- `config.dateLockEnabled = false` als Standard.
- `?dateLock=1` / `?dateLock=0` überschreibt den Standard für Demo und Tests.
- `?date=YYYY-MM-DD` simuliert „heute" (nur Entwicklungs-/Testhilfe, nicht im UI sichtbar).

Die UI erhält einen berechneten `allowedMaxDay` (0–24) und leitet daraus Türchen-Zustände,
Hinweise und die Lösungsvalidierung ab.

## Konsequenzen

- Das Verhalten ist ohne Code-Umbau über die Konfiguration und URL testbar.
- Nach Weihnachten (Dezember) bleibt der Kalender vollständig nachholbar; ab Januar wartet er wieder
  auf den nächsten Advent. Das ist eine bewusste saisonale Produktentscheidung.
- Die Datums-Logik bleibt DOM-frei und vollständig testbar.
- `?date=` ist eine reine Debug-Hilfe; sie verändert weder Persistenz noch gespeicherte Lösungen.
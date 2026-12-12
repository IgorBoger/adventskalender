# 0003 - Persistenzschema und Sanitisierung des Spielzustands

## Status

Akzeptiert

## Kontext

Fortschritt und Türchen-Mischung müssen Reloads überleben (`localStorage`). Der Zustand kann durch manuelle Eingriffe, alte Versionen oder einen blockierten Speicher beschädigt sein. Die sequenzielle Freischaltung verlangt außerdem, dass gelöste Türchen immer einen lückenlosen Präfix bilden.

## Entscheidung

Ein versionierter Eintrag unter `weihnachtskalender.state.v1` mit:

```json
{
  "version": 1,
  "slots": [/* 24 Tage, Slot 23 = 24 */],
  "solved": [/* lückenloser Präfix, aufsteigend */]
}
```

Beim Laden wird der Zustand sanitisiert: ungültige Slot-Zuordnungen werden neu gemischt, `solved` wird auf den längsten gültigen Präfix gekürzt, Duplikate und Werte außerhalb 1–24 werden verworfen. Der reparierte Zustand wird sofort zurückgeschrieben. Ist `localStorage` nicht verfügbar, arbeitet die App mit einem In-Memory-Zustand weiter und zeigt einen sichtbaren Hinweis.

## Konsequenzen

- Ein beschädigter Zustand blockiert das Spiel nicht.
- Gelöste Türchen bleiben garantiert sequenziell; die Freischaltlogik kann sich darauf verlassen.
- Ein blockierter Speicher kostet die Persistenz, nicht die Spielbarkeit.
- Eine spätere Schema-Änderung braucht einen neuen Versionsschlüssel oder eine Migration.
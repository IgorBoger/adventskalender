# 0007 - Weihnachtsfinale als Modus des bestehenden Aufgaben-Dialogs

## Status

Akzeptiert

## Kontext

Nach Türchen 24 soll ein dreiphasiges, stimmungsvolles Finale erscheinen (~12–15 s, ohne Canvas,
ohne Sound, überspringbar, mit Reduced-Motion-Variante). Türchen 24 bleibt wieder öffnbar und soll
das Finale erneut abspielen. Ein zweites modales `<dialog>` neben dem bereits offenen Aufgaben-Dialog
würde Fokus- und Escape-Handling verkomplizieren.

## Entscheidung

Das Finale nutzt denselben `#task-dialog`, erhält aber die Klasse `dialog--finale` und füllt den
Viewport. Die drei Phasen (Baum/Lichter → Schnee/fallende Kugeln → „Frohe Weihnachten") werden über
CSS-Klassen und `setTimeout` gesteuert; die Timer werden beim Schließen aufgeräumt. Ein sichtbarer
„Weiter"-Button und Escape beenden das Finale jederzeit. Bei `prefers-reduced-motion` wird die
statische Endszene sofort gezeigt. Die Baum-/Kugel-/Schneegrafiken sind inline CSS/SVG, ohne
externe Assets, ohne Canvas und ohne Sound.

## Konsequenzen

- Ein einziges Modal- und Fokusmodell bleibt erhalten; nach dem Schließen wird wieder das
  Türchen 24 fokussiert.
- Das Finale ist unabhängig von der Uhrzeit: Es startet nach dem Lösen von Türchen 24 und wird beim
  erneuten Öffnen wiederholt.
- Alle Animationen respektieren `prefers-reduced-motion`.
- Die Phasen-Timer müssen bei jedem Schließen/Öffnen sauber gecleart werden.
# 0004 - Epic 1 liefert alle 24 Türchen als Multiple-Choice

## Status

Akzeptiert

## Kontext

Die Spec sieht für Epic 1 den Multiple-Choice-Kern vor; `text`- und `speedclick`-Aufgaben folgen in Epic 2 (Türchen 5, 10, 16, 21 sowie 12 und 23). Würde Epic 1 die späteren Typen bereits als nicht spielbare Platzhalter ausliefern, wäre der Kalender nicht lückenlos von 1 bis 24 testbar.

## Entscheidung

Epic 1 liefert alle 24 Aufgaben als `mc`, damit der komplette Kalender inklusive Finaltürchen spielbar und reviewbar ist. Das Datenmodell trägt bereits das Feld `type`. Epic 2 ersetzt die sechs vorgesehenen Aufgaben durch `text` bzw. `speedclick` und ergänzt die zugehörigen Renderer — ohne Umbau der Freischalt-, Persistenz- oder Grid-Logik.

## Konsequenzen

- Epic 1 erfüllt die Akzeptanzkriterien vollständig und ist im Browser durchspielbar.
- Epic 2 ändert Daten und Aufgaben-Renderer, nicht den Spielkern.
- Bis Epic 2 sind die späteren Mini-Games noch nicht sichtbar; das ist bewusst und im Changelog dokumentiert.
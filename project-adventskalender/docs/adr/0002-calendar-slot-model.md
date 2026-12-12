# 0002 - Kalender-Slot-Modell mit persistierter Türchen-Mischung

## Status

Akzeptiert

## Kontext

Der Kalender braucht ein unregelmäßiges Raster mit 24 Türchen, wobei Türchen 24 das größte ist. Die Nummern sollen gemischt, aber über Reloads stabil sein. Gleichzeitig muss die Tastatur-Reihenfolge numerisch bleiben, und mobil ist ein anderes Raster nötig.

Optionen waren ein zufällig generiertes CSS-Grid, absolut positionierte Kacheln oder ein festes Slot-Modell.

## Entscheidung

Es gibt 24 abstrakte Slots (`slot0`–`slot23`) mit festen `grid-template-areas` je Breakpoint. Slot 23 ist immer der große 2×2-Slot und enthält Türchen 24. Die übrigen Tage 1–23 werden per Fisher-Yates auf die Slots 0–22 verteilt; die Zuordnung `slots[slotIndex] = day` wird in `localStorage` gespeichert und bei „Neu starten" neu gemischt.

Gerendert wird in numerischer Tagesreihenfolge (1→24); jedes Türchen erhält seine Position über die Slot-Klasse. Dadurch bleibt die DOM-/Tab-Reihenfolge numerisch, während die visuelle Anordnung gemischt ist.

## Konsequenzen

- Eine einzige persistierte Permutation funktioniert für Desktop und Mobil; die konkrete Position unterscheidet sich je Breakpoint.
- Türchen 24 bleibt immer der größte Slot, unabhängig von der Mischung.
- Neue Breakpoints benötigen nur ein weiteres `grid-template-areas`-Set mit denselben 24 Slot-Namen.
- Die Tastaturbedienung folgt der numerischen Reihenfolge, nicht der visuellen Anordnung.
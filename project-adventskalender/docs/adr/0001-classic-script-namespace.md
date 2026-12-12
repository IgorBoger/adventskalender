# 0001 - Classic-Script-Architektur mit `window.Advent`-Namespace

## Status

Akzeptiert

## Kontext

Die Spec legt reines HTML/CSS/JS ohne Build-Schritt fest; `index.html` soll direkt geöffnet werden können. Zur Wahl standen:

- mehrere klassische `<script src="...">`-Dateien mit globalen Funktionen,
- ES-Module (`type="module"`), die einen HTTP-Server benötigen,
- ein Bundler/Dev-Server (Vite), der einen Build-Schritt einführt.

Für den Workshop soll das Projekt ohne Toolchain laufen und trotzdem nicht in einer einzigen großen Datei enden.

## Entscheidung

Mehrere klassische Scripts, eingebunden in fester Reihenfolge. Jede Datei erweitert den gemeinsamen Namespace `window.Advent` (`config`, `game`, `storage`, `ui`, `questions`). Es gibt keine ES-Module, keinen Bundler und keine externen Laufzeit-Abhängigkeiten.

## Konsequenzen

- `index.html` läuft per Doppelklick über `file://`; für zuverlässige Persistenz kann zusätzlich ein einfacher statischer Server genutzt werden.
- Klare Trennung in Daten, Spiellogik, Persistenz und UI ohne Build-Overhead.
- Die Ladereihenfolge in `index.html` ist relevant und muss dokumentiert bleiben.
- Der globale Namespace bleibt klein; neue Module müssen sich daran halten.
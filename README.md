# Schattenhain · Himmelskrone

[Auf GitHub Pages spielen](https://galgental9ps-png.github.io/StarGame/)

Ein isometrisches Action-Rollenspiel für Tastatur, Maus und Touch. Jede Welt hat eine eigene Karte, Schätze und eine Arena mit vier Wellen. Besiege Vektor-Null, um mit deiner Ausrüstung nach Himmelskrone zu reisen.

Mit **Neues Spiel** wählst du dein Startlevel. **Weiterspielen** erscheint, sobald ein automatischer Spielstand vorliegt. Unter **Spielstand laden** kannst du auch einen der drei manuellen Speicherplätze auswählen oder eine Datei importieren. Ein neues Spiel ersetzt den automatischen Spielstand erst nach der Levelauswahl.

## Lyra

Lyra hat 32 Posen für Bewegung, Schwertkampf, Magie und Supermodus. Unter **Menü → Aktionen** oder **Ausrüstung → Aktionen** zeigt sie ihre neun Schwerttechniken und einen Sprint mit der aktuellen Ausrüstung. **Stopp** beendet die Vorschau.

Die transparenten PNG-Bögen [Kampf und Sprint](assets/lyra.png) und [Bewegung und Spezialaktionen](assets/lyra-motion.png) enthalten je 16 Posen. Die Bildgrenzen, Fußpunkte und Klingenpositionen stehen in `lyraFrames` in `game.js`.

## Schwerttechniken

Lyra macht beim Zuschlagen einen Ausfallschritt. Schwere Hiebe und Sprungangriffe tragen sie weiter. Der Treffer zählt in der Schlagbewegung. Eine Parade oder ein Ausweichschritt vor dem Treffer bricht den Angriff ab.

| Tasten | Aktion |
| --- | --- |
| L oder Leertaste | Leichter Hieb |
| X | Sternspalter |
| L, L, L oder Leertaste halten | Klingenwirbel |
| L, X | Kreuzschnitt |
| L, L, X | Himmelssturz |
| E, L | Blitzstich |
| E, X | Kometenstoß |
| V kurz vor einem Treffer, dann L | Sonnenkonter |

Mit **K** öffnest du die Techniken. **WASD** bewegt Lyra, **Q** wirft einen Feuerball, **R** heilt, **F** aktiviert den Supermodus. **I** zeigt deine Ausrüstung, **M** öffnet die Karte und **Esc** das Spielmenü.

Die drei manuellen Speicherplätze und der automatische Spielstand sind an Browser und Website gebunden. Zum Wechsel zwischen Geräten oder von der Offline-Datei zur Website nutze **Menü → Speichern → Datei exportieren** und **Menü → Laden → Datei laden**.

## Offline spielen

Im Projektordner erzeugt `python3 offline.py` die eigenständige Datei `Schattenhain-Himmelskrone.html`. Öffne sie im Browser. Die Website selbst benötigt nur `index.html`, `style.css`, `game.js` und die Bilder unter `assets/`.

Der optionale Test `node tests/game.cjs` benötigt Playwright mit Chromium. Mit der Umgebungsvariable `CHROMIUM_PATH` lässt sich ein bereits installierter Chromium-Browser auswählen.

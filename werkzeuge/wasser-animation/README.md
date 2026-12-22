# Wasser-Animation für Foundry-Karten

Nahtlose Schleife (12 s, 288 Bilder, 24 fps, VP9/WebM) aus einem WebGL-Shader, gerendert in Headless-Chrome. Kein ffmpeg nötig; gebraucht werden Chrome sowie Python mit `numpy` und `Pillow`.

**Bilder:** Kartenbilder kommen nicht ins Repo. Die Quellen der beiden Beispiele liegen auf dem Pi unter `/root/foundrydata/Data/worlds/frozen-sick/assets/maps/quellen-wasser/` und damit im Backup. Vor dem Rendern hierher holen:

```
scp -r root@192.168.178.63:/root/foundrydata/Data/worlds/frozen-sick/assets/maps/quellen-wasser/* .
```

`wv/water.jpg` ist die Textur `Water_A_01.jpg` von Forgotten Adventures, auf 2048 × 2048 gebracht.

## Ablauf

1. **Ebenen trennen:** Alles, was über dem Wasser liegt (Deck, Steg, Kai), als WebP mit Transparenz. Boote einzeln, nach Silhouette geschnitten.
2. **Abstandskarte:** `*_prep.py` misst den Abstand zu festen Kanten und schreibt `wv/dist*.png`. Sie steuert die Gischt. Pfähle und Boote bekommen schmalere Gischt.
3. **Shader:** `wv/schiff.html` (offenes Hafenwasser) oder `wv/rote-naht.html` (Fluss, überflutete Stufen, Wellen auf der Treppe) kopieren. Anpassen: Canvas- und Videogröße, Pixel je Feld in `vec2 p`, Maße der Abstandskarte, Strömung in `flow()`, bei der Treppe `X0`, der y-Bereich in `st` und die Wellenhöhen in `lap()`. Alle Zyklen müssen ganze Umläufe je Schleife sein.
4. **Standbilder ansehen:** `python render.py rote-naht.html "m=still"`
5. **Video:** `python render.py rote-naht.html "m=vid&b=5000000"`, dann `python mux.py 560 2240 rote-naht-wasser.webm`
6. **Foundry:** Kachel mit Loop und Autoplay, Lautstärke 0, gesperrt, sort unter dem Kai. Keinen Wasserfilter darüberlegen. Bei jeder neuen Fassung neuer Dateiname, sonst zeigt der Browser die alte.

`schiff_cut.py` zerlegt die Dungeondraft-Exporte des Schiffs; die Exportpfade stehen oben im Skript und gelten nur für diesen Stand.

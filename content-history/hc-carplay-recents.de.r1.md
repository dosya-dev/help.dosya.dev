---
{
  "articleId": "hc-carplay-recents",
  "locale": "de",
  "revision": 1,
  "title": "Zuletzt gehörte dosya-Titel öffnen",
  "summary": "Nutzen Sie Verlaufszeilen in CarPlays Hauptliste. Erfahren Sie, wie Sie die Wiedergabe fortsetzen oder einen Titel neu starten und nicht mehr erreichbare Cloud-Titel prüfen.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts und apps/mobile/src/incar/browseScreen.test.ts geprüft. Keine Produktions-CarPlay-Hardware verbunden.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay-Wiedergabeverlauf",
    "Audiowiedergabe im Auto",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosya zeigt den Wiedergabeverlauf oben in der CarPlay-Hauptliste. Es gibt keine eigene Seite oder Schaltfläche **Recents**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="CarPlay-Verlauf: Continue Listening setzt an gespeicherter Position fort. Andere letzte Titel starten bei null." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie zwischen einer fortsetzbaren Zeile und letzten Titeln des Workspace. Ein normaler Verlaufseintrag startet am Anfang. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## So funktioniert der Verlauf

CarPlay gibt es nur auf dem iPhone. Nötig sind Apples Audio-Entitlement, eine wiederherstellbare angemeldete Sitzung und ein aktiver Workspace.

Bei aktivem Audio speichert dosya dessen Identität und Quelle lokal. Die Positionsmarke wird alle 2 Sekunden aktualisiert. Das Gerät speichert die IDs der 20 zuletzt gehörten Dateien über alle Workspaces hinweg und zeigt nur Einträge des aktiven Workspace an.

**Weiterhören** setzt das aktuelle Element an der gespeicherten Position fort, sofern diese größer als null ist. Andere Verlaufszeilen starten bei 0:00. Beide Wege laden nur die gewählte Datei und geben sie allein wieder. Die frühere Ordnerwarteschlange wird nicht rekonstruiert.

## Schritte

1. Verbinden Sie das iPhone im Stand mit dem Fahrzeug und öffnen Sie **dosya** in CarPlay.
2. Prüfen Sie den aktiven Workspace am Telefon. Ohne Sitzung erscheint **Öffnen Sie dosya auf Ihrem iPhone, um sich anzumelden.**.
3. Wählen Sie **Weiterhören**, um an der gespeicherten Position fortzufahren.
4. Wählen Sie eine andere Verlaufszeile, um diesen Titel neu zu starten.
5. Prüfen Sie den Titel vor der Fahrt in der nativen Wiedergabeansicht.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Telefon-Dateivorschau zum Prüfen eines Cloud-Titels, wenn seine gespeicherte CarPlay-Zeile nicht abspielt." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie am Telefon die Erreichbarkeit einer Datei, wenn ihre CarPlay-Verlaufszeile nichts bewirkt. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**Weiterhören** setzt die Wiedergabe nach dem Öffnen der Datei an der gespeicherten Position fort. Normale Verlaufszeilen starten bei null. Cloud-Daten bleiben unverändert. Abmelden löscht beide Verlaufstabellen, damit andere Konten sie nicht sehen.

Gelöschte oder nicht erreichbare Titel lösen keinen CarPlay-Dialog aus. Beim Antippen passiert nichts. Ein Eintrag kann bestehen bleiben, bis neuere Titel ihn aus dem Verlauf mit höchstens 20 Einträgen verdrängen oder Kontodaten entfernt werden.

## Fehlerbehebung

- **Kein Verlauf.** Spielen Sie entsperrtes Audio am Telefon ab, prüfen Sie den Workspace und stellen Sie die Verbindung erneut her.
- **Die gespeicherte Position ist leicht veraltet.** Sie wird alle 2 Sekunden aktualisiert.
- **Eine Zeile bewirkt nichts.** Prüfen Sie Verbindung und Dateizugriff.
- **Die Anmeldezeile erscheint.** Stellen Sie die Sitzung am iPhone wieder her.

## Weitere Anleitungen

- [Medienvorschau steuern](/files/media-preview-controls)
- [Dateien mobil durchsuchen](/files/mobile-browse-files)

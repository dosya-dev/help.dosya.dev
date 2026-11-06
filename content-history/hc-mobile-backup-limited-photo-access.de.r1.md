---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "de",
  "revision": 1,
  "title": "Eingeschränkten Fotozugriff für die mobile Sicherung erweitern",
  "summary": "Erweitern Sie den eingeschränkten Mediathekszugriff, damit dosya mehr iPhone-Fotos sichern kann. Scannen Sie den gewählten Cloud-Sicherungsumfang erneut und prüfen Sie ein neu freigegebenes Element.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand aktueller lokaler Produktquellen zu Fotoberechtigungserkennung, Hinweis zum eingeschränkten Fotozugriff, Geräteeinstellungen, Mediathekszählung und Sicherungsscans geprüft. Bildbezug und wiederholte Texte anhand bestehender Aufgabenanleitung und Screenshot-Thema geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "Sicherung bei eingeschränktem Fotozugriff",
    "Berechtigung zur iPhone-Fotosicherung",
    "Cloud-Fotosicherung",
    "Alle Fotos für dosya erlauben",
    "Fehlende Fotos in mobiler Sicherung"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
Bei eingeschränktem iPhone-Fotozugriff kann dosya nur Fotos und Videos scannen und sichern, die das Betriebssystem freigegeben hat. Die Ansicht Sicherung zeigt **Eingeschränkter Fotozugriff** mit **Es werden nur ausgewählte Fotos gesichert.** Eine erweiterte Berechtigung allein lädt nichts hoch. Beim nächsten Scan kann die App dadurch mehr geeignete Medien erkennen.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Erweitern des Fotozugriffs für die mobile Sicherung: Berechtigung Photos öffnen. Vollen Mediathekszugriff wählen, damit dosya-Sicherungsfilter den Umfang bestimmen, oder die beschränkte Auswahl um gewünschte Fotos erweitern. Files im aktiven Workspace öffnen und Cloud-Kopie prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oberflächengrafik: Öffnen Sie den Berechtigungshinweis, ändern Sie die Einstellung auf dem Telefon und kehren Sie zu dosya zurück. Scannen Sie erneut und prüfen Sie das Ergebnis. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Prüfen Sie den aktiven dosya-Workspace im Kopfbereich des Tabs **Sicherung**.
- Wählen Sie ein nicht vertrauliches Foto, das derzeit außerhalb der erlaubten Auswahl liegt.
- Prüfen Sie **Was gesichert wird**. Geräteordner-, Medientyp-, Datums- und Dateigrößenfilter gelten auch nach Erweiterung der Berechtigung.
- Lassen Sie das Telefon online und nutzen Sie einen Workspace mit genug Cloud-Speicher für das Testelement.

## Schritte: Fotozugriff erweitern

1. Öffnen Sie dosya und wählen Sie **Sicherung**.
2. Tippen Sie in der Hinweisliste auf **Eingeschränkter Fotozugriff**. dosya öffnet die Betriebssystemeinstellungen für die App.
3. Öffnen Sie die Berechtigung Photos. Wählen Sie vollständigen Mediathekszugriff, wenn die gewählten dosya-Sicherungsfilter den Umfang bestimmen sollen. Oder erweitern Sie die eingeschränkte Auswahl nur um die gewünschten Fotos.
4. Kehren Sie zu dosya zurück und öffnen Sie **Sicherung** erneut. Sobald die Ansicht wieder im Vordergrund ist, prüft sie den Fotozugriff erneut.
5. Prüfen Sie die Gesamtzahl der Sicherungsabdeckung. Sie kann steigen, weil die App nun zusätzliche verfügbare Elemente zählen kann.
6. Tippen Sie zum erneuten Scannen auf die Sicherungstaste.
7. Beobachten Sie, ob das Testfoto als ausstehend erscheint oder hochgeladen wird. Warten Sie, bis es unter **Gesichert** erscheint.
8. Öffnen Sie **Dateien** im aktiven Workspace und prüfen Sie die Cloud-Kopie.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile dosya-Verfügbarkeitsseite zur automatischen Fotosicherung in voller Auflösung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Fotoberechtigung bestimmt, was die mobile App sehen kann. Die Filter von dosya bestimmen, welche sichtbaren Elemente zum Sicherungsumfang zählen. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Bei vollständigem Zugriff verschwindet der Hinweis. Bleibt der Zugriff eingeschränkt, werden stattdessen die neu gewählten Elemente sichtbar. Die gesamte Sicherungsabdeckung entspricht der zugänglichen, gefilterten Mediathek. Das Testfoto ist im gewünschten dosya-Workspace verfügbar.

## Grenzen und wichtige Details

- Vollständiger Zugriff setzt die Einstellungen **Geräteordner**, **Fotos**, **Videos**, **Start ab** und **Große Dateien überspringen** nicht außer Kraft.
- Frühere Cloud-Kopien bleiben in dosya erhalten, wenn Sie die Berechtigung auf dem Telefon ändern.
- Der Entzug des Fotozugriffs verhindert neue Scans, löscht aber keine bereits im Workspace gespeicherten Dateien.
- Ein erweiterter Zugriff kann die Zahl der ausstehenden Elemente beim nächsten Scan stark erhöhen.

## Fehlerbehebung

**Der Hinweis bleibt nach der Änderung.** Verlassen Sie den Tab Sicherung und öffnen Sie ihn erneut. Prüfen Sie, ob das Betriebssystem die dosya-Berechtigung gespeichert hat. Starten Sie die App neu, falls die Rückkehr aus den Betriebssystemeinstellungen nicht funktioniert hat.

**Ein neu erlaubtes Foto fehlt noch.** Prüfen Sie die Geräteordner-, Medientyp-, Datums- und Größenfilter in dosya. Der Zugriff auf das Foto muss auf dem Telefon erlaubt sein und das Foto muss den Sicherungsfiltern entsprechen.

**Das Element erscheint, lädt aber nicht hoch.** Prüfen Sie Pausen wegen WLAN, Laden, Speicher, Mitgliedschaft oder Uploadberechtigung. Versuchen Sie es dann einmal erneut.

## Verwandte Anleitungen

- [Fehlerhafte Sicherungselemente erneut versuchen](/files/mobile-backup-retry-failed)
- [Hintergrundsicherung prüfen und beheben](/troubleshooting/mobile-background-backup)

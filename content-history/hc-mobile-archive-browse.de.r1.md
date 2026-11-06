---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "de",
  "revision": 1,
  "title": "Archiv auf dem Mobilgerät durchsuchen",
  "summary": "Durchsuchen Sie mobil ZIP-, ISO- und IMG-Ordner in Dosya. Öffnen Sie Bildvorschauen, übertragen Sie andere Einträge und speichern Sie geeignete Dateien sicher im Cloud-Speicher.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts und apps/api/src/pages/api/files/[id]/archive/entry.ts geprüft. Das Produktionsverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Mobile Archive durchsuchen",
    "Mobile Dateiwerkzeuge",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
Die mobile Dosya-App durchsucht `.zip`, `.iso` und ISO-9660-`.img` Ebene für Ebene. Das Öffnen der Archivliste entpackt nicht alle Einträge und lädt nicht die ganze Quelldatei herunter.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Mobiles Archiv: Stamm- und Ordnersegmente, Eintragsliste, Bildvorschau, Übertragung und Cloud-Speicherung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Navigieren Sie Archivebene für Archivebene und wählen Sie dann Bildvorschau, Übertragung durch das Betriebssystem oder neue Dosya-Kopie. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Navigation und Verfügbarkeit

Der Kopfbereich zeigt den aktuellen Ordner und **in archive-name**. Die Pfadnavigation beginnt mit **Stammordner**, gefolgt von jedem Ordner des aktuellen Pfads, und nennt die Zahl der Einträge dieser Ebene. Das Antippen öffnet einen Ordner. Zurück im Kopfbereich und die Android-Zurücktaste führen zuerst eine Ebene höher; erst im Stammordner verlassen Sie das Archiv. In Unterordnern ist die Zurück-Wischgeste deaktiviert, damit sie nicht den gesamten Navigationskontext verwirft.

Einträge mit STORE oder DEFLATE lassen sich öffnen. Verschlüsselte Einträge zeigen **Passwortgeschützt**, nicht unterstützte Verfahren **Komprimierung nicht unterstützt**. In beiden Fällen sind die Einträge deaktiviert. Ordner zeigen ihre Elementzahl, geeignete Dateien ihre unkomprimierte Größe.

## Schritte

1. Öffnen Sie in der iOS- oder Android-App eine ZIP-, ISO- oder IMG-Datei aus dem gewünschten Workspace.
2. Warten Sie auf die Stammliste. Oben steht **Archiv** oder **Datenträgerabbild**.
3. Tippen Sie auf einen Ordner. Mit einem Pfadsegment springen Sie direkt zu einer früheren Ebene, ohne wiederholt Zurück zu drücken.
4. Tippen Sie auf ein Bild für die dunkle App-Vorschau. Unten stehen Eintragsname und Größe; **Vorschau schließen** führt zurück.
5. Tippen Sie auf einen anderen geeigneten Dateityp, um ihn in den App-Cache zu laden und den Teilen-Dialog zu öffnen. Das Zugriffstoken steht im Anfrageheader, nicht in der URL.
6. Für eine Kopie im Cloud-Speicher nutzen Sie **„name“ in dosya speichern**, wählen Sie unter **Speichern in …** einen Ordner und tippen Sie auf **Hier speichern**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Plattformübersicht zum Erkennen der unterstützten iPhone- und Android-Apps zum Archivdurchsuchen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Archivansicht gehört zu Dosyas mobilen Apps. Browser und Desktop nutzen stattdessen eine Baumansicht mit zwei Bereichen. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Regeln für Vorschau, Übertragung und Speichern

Bilder nutzen die Vorschauberechtigung und können bei reinem Lesezugriff sichtbar bleiben. Das Antippen anderer Dateien löst mit `dl=1` eine Anfrage für den Export aus, da der Teilen-Dialog Save to Files oder AirDrop anbieten kann. Bei gesperrtem Downloadzugriff steht **Sie dürfen diesen Eintrag nicht speichern oder freigeben.** Andere Cache- oder Netzwerkfehler melden **Dieser Eintrag konnte nicht übertragen werden.**

Speichern in Dosya erfordert außerdem Uploadberechtigung und ein erlaubtes Ziel. Ordnerbeschränkte Mitglieder bleiben im zugewiesenen Ordnerbaum. Bei einem einzelnen Element erscheint bei Erfolg **„name“ in dosya gespeichert**. Serverablehnungen wegen Sperre, Kontingent, Berechtigung oder Dateilimit erscheinen in der Auswahl.

**Alles in dosya speichern** ist im Archivstamm verfügbar und erfordert auch die Berechtigung **Ordner erstellen**, da die entpackte Struktur in einem Ordner mit Archivnamen landet. Eine Ordnerplanung umfasst höchstens 500 geeignete Dateien. Darüber steht **Dieser Ordner enthält N Dateien. Speichern Sie kleinere Ordner (bis zu 500) oder übertragen Sie das Archiv.** Fortschritt heißt **N von M werden gespeichert**; **Abbrechen** ist verfügbar. Abbruch und spätere Fehler entfernen keine bereits gespeicherten Ordner oder Einträge.

Ohne sichere Einträge meldet der Stamm **Dieses Archiv ist leer.** In leeren Unterordnern steht **Dieser Ordner ist leer.** Ein gekürzter Index meldet **Die ersten X von Y Einträgen werden angezeigt. Übertragen Sie das gesamte Archiv, um die übrigen Einträge zu erhalten.** Eine abgelehnte Liste mit Status 413 ergibt **Dieses Archiv ist zu groß für die Inhaltsliste. Laden Sie es herunter, um den Inhalt zu öffnen.**

## Erwartetes Ergebnis

Pfadsegmente und Kopfbereich zeigen die Ebene. Ein Bild öffnet sich in Dosya; andere geeignete Dateitypen erreichen bei erlaubtem Export den Teilen-Dialog. Gespeicherte Einträge erscheinen als eigene Dateien im gewählten Workspace-Ordner. Bloßes Durchsuchen ändert den Container nicht.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Duplikate prüfen](/files/review-duplicates)

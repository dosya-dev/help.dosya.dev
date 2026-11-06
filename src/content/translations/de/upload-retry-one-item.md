---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "de",
  "revision": 1,
  "title": "Einen gescheiterten Upload-Eintrag wiederholen",
  "summary": "Wiederholen Sie eine Fehlerzeile, solange der Tab die Quelle hält. Wählen Sie nach dem Neuladen eine Datei mit gleichem Namen und gleicher Größe. Fertige Einträge bleiben unberührt.",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/stores/uploads.ts; apps/api/src/pages/api/upload/init.ts.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "einen Upload-Eintrag wiederholen",
    "Upload-Wiederherstellungsdetails",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
Nutzen Sie **Wiederholen** an einer **Fehler**-Zeile, solange der aktuelle Tab deren Dateidaten hält. Nur diese Zeile wird neu eingereiht, fertige bleiben unverändert. Während des neuen Versuchs wird der bisherige Fehler gelöscht. **Fehlgeschlagene wiederholen** ist eine separate Sammelaktion.

Nach dem Neuladen behält eine vorhandene **Fehler**-Zeile ihren Status, aber keine Dateidaten. Die Aktion Wiederholen ist deaktiviert. **Fehlgeschlagene wiederholen** verarbeitet jede Fehlerzeile: Datenlose werden **Unterbrochen**, Fehlerzeilen mit Daten werden neu eingereiht. Erst dann erscheint je unterbrochener Zeile **Fortsetzen**. Eine Multipart-Sitzung behält serverseitig erfasste Teile. Ein Einzel-PUT-Upload beginnt bei null.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="Ablaufkarte mit vier Schritten zur Upload-Wiederholung: Fehler prüfen, Ursache beheben, nach dem Neuladen Retry all failed für datenlose Zeilen zu Interrupted, dann eine Zeile mit Resume prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beheben Sie zuerst die Ursache. Nutzen Sie nach dem Neuladen <strong>Retry all failed</strong> für den Wechsel von Error zu Interrupted und dann <strong>Resume</strong> nur an der gewünschten Zeile. <a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Upload-Warteschlange** und lesen Sie die ganze Fehlermeldung, bevor Sie entscheiden, ob ein neuer Versuch sinnvoll ist.
2. Beheben Sie die Ursache: Verbindung herstellen, Speicher freigeben, erlaubte Dateiendung wählen, Ziel entsperren oder Berechtigung erhalten.
3. Bietet die Zeile noch **Wiederholen**, wählen Sie diese Aktion dort einmal. Nur dieser Weg wiederholt vor dem Neuladen gezielt eine Fehlerzeile.
4. Ist Wiederholen nach dem Neuladen deaktiviert, wählen Sie **Fehlgeschlagene wiederholen** im Wissen, dass alle Fehlerzeilen betroffen sind. Datenlose werden **Unterbrochen**. Wählen Sie dann **Fortsetzen** an der gewünschten Zeile und eine lokale Datei mit demselben Namen und derselben Bytegröße.
5. Wählen Sie keine ähnlichen Dateien, die **Diese Datei stimmt nicht überein. Name oder Größe weichen ab.** auslösen. Beobachten Sie die fortgesetzte Zeile über **Eingereiht** und Prozentfortschritt. Fertige Zeilen bleiben **Erledigt**.
6. Bei **Erledigt** wählen Sie **Datei ansehen** oder **Speicherort öffnen** und vergleichen Sie den Zielnamen und die angezeigte Größe mit der Quelle.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Dosya-Upload-Warteschlange mit recovery-example.txt im Status Error nach Network error und Retry daneben." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Die Aktion <strong>Retry</strong> neben der Fehlerdatei begrenzt die Wiederherstellung auf diesen einen Versuch. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Wiederholen an einer Zeile reiht nur diese Fehlerzeile neu ein. Nach dem Neuladen kann die Sammelwiederherstellung alle Fehlerzeilen mit Daten neu einreihen. Datenlose werden Unterbrochen. Fortsetzen wirkt dann auf eine gewählte Zeile. Ein erfolgreicher Versuch erreicht **Erledigt**, ohne vorher fertige Übertragungen neu zu starten.

Bei Ablehnung wegen paralleler Workspace-Uploads wartet der Client automatisch drei Sekunden und wiederholt bis zu fünfmal, bevor er einen Fehler zeigt. Klicken Sie während dieser Wartezeit nicht wiederholt auf Wiederholen. Abbrechen stoppt aktive Anfragen und markiert **Abgebrochen**. Entfernen löscht nur den Warteschlangeneintrag. Eine gleichnamige Wiederholung kann eine neue Version ergeben, wenn am Ziel inzwischen eine aktive Datei mit diesem Namen liegt.

## Verwandte Anleitungen

- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Upload sicher abbrechen](/uploading/cancel-upload)

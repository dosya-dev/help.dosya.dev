---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "de",
  "revision": 1,
  "title": "Unerwünschten mobilen Download sicher entfernen",
  "summary": "Leeren Sie den mobilen Datei-Cache sicher. Die Aktion betrifft den gesamten Cache. Erfahren Sie, wie er sich von Kopien in Galerie oder Dateien unterscheidet.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/src/upload/store.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobile lokale Dateikopie entfernen",
    "mobile Dateiverwaltung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
Die mobile App bietet keine dateiweise Aktion **Remove local copy**. Unterstützt wird **Einstellungen** → **Speicher** → **Vom Cache belegter Speicher** → **Leeren**. Dabei werden wiederherstellbare App-Caches gemeinsam geleert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Cache leeren: Storage used by cache, Vorprüfung ohne wartende, aktive, vorbereitete oder wiederholbare fehlerhafte Uploads, Clear, Cache cleared und Cloud-Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cache leeren: Prüfen Sie **Storage used by cache**, schließen Sie jeden wiederholbaren Upload ab oder klären Sie ihn, tippen Sie auf **Clear**, prüfen Sie **Cache cleared** und öffnen Sie die Cloud-Datei erneut. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Explizit gespeicherte Kopien in Android-Downloads, auf SD-Karten, in iOS-Dateien, Fotos oder Galerie werden nicht entfernt. Sie liegen außerhalb des privaten Dosya-Caches und müssen in der jeweiligen System-App gelöscht werden.

## Schritte

1. Öffnen Sie **Einstellungen** und suchen Sie unter **Speicher** den Eintrag **Vom Cache belegter Speicher**.
2. Lesen Sie die gemessene Cache-Größe. Sie umfasst Miniaturen, geöffnete Dateien, temporäre Kopien, extrahierte Live Photo-Daten und den entschlüsselten Vault-Cache.
3. Schließen Sie vor dem Leeren jeden Upload mit `queued`, `uploading`, vorbereiteten Dateien oder wiederholbarem `error` ab oder klären Sie ihn. Dosya verweigert das Leeren bei aktiven Übertragungen, eine Fehlerzeile allein blockiert es aber nicht.
4. Tippen Sie auf **Leeren** und warten Sie auf **Cache geleert**. Verlassen Sie die Ansicht nicht, solange **Wird geleert…** angezeigt wird.
5. Prüfen Sie, ob der Messwert sinkt. Das Leeren erfolgt so weit wie möglich; Daten, die das Betriebssystem nicht entfernen kann, können zurückbleiben.
6. Öffnen Sie eine uneingeschränkte Cloud-Datei erneut. Prüfen Sie, dass sie wieder heruntergeladen wird und die Serverkopie unverändert bleibt.

### Was beim Leeren erhalten bleibt

Ein offener Upload kann auf die einzige vorbereitete Kopie einer aus einer anderen App geteilten Datei verweisen. Hat ein Element gerade den Status `queued` oder `uploading`, wird das Leeren abgelehnt: **Ein Upload läuft. Warten Sie, bis er abgeschlossen ist, und leeren Sie dann den Cache.**

Die allgemeine Datei-Cache-Bereinigung erhält die URIs nicht abgeschlossener Uploads. Die vorherigen Bereinigungen für Live Photo, temporäre Dateidaten und Vault nutzen diese Schutzliste aber nicht. Vorbereitete Quellen oder erneut versuchbare Fehlerquellen dort können trotz bestehender Uploadzeile gelöscht werden. Bevor Sie **Leeren** wählen, schließen Sie den Upload ab, entfernen Sie die Fehlerzeile nach Sicherung des Originals anderswo oder stellen Sie anderweitig sicher, dass keine solche Quelle vom Dosya-Cache abhängt. Jede Bereinigung erfolgt so weit wie möglich; ein Fehler hält spätere Schritte nicht auf.

### Was sich nicht rückgängig machen lässt

Zwischengespeicherte Downloads lassen sich erneut vom Server abrufen. Cloud-Datei, Kommentare, Versionen, Freigabelinks und Workspace-Mitgliedschaft bleiben unverändert. Das Löschen externer Kopien in Dateien, Downloads oder Galerie ist davon getrennt und kann je nach Papierkorbregeln der App endgültig sein.

## Erwartetes Ergebnis

Wiederverwendbare und temporäre Cache-Daten werden so weit wie möglich entfernt. Cloud-Dateien bleiben verfügbar. Da nach der Vorprüfung keine erneut versuchbare vorbereitete Quelle oder Fehlerquelle mehr vom Cache abhängt, geht keine ausstehende Quelldatei verloren. Exportierte Kopien auf dem Gerät bleiben bis zur dortigen Löschung am Systemziel.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Datei auf dem Mobilgerät herunterladen](/files/mobile-download-file)

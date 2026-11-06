---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Datei in einer anderen mobilen App öffnen",
  "summary": "Übergeben Sie herunterladbare dosya-Dateien mit „Teilen über…“ an andere Apps. Beachten Sie das vorherige Laden in den Cache sowie Einschränkungen durch Sperren, Netzwerk und App-Unterstützung.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts, apps/mobile/src/viewer/ViewerMoreSheet.tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobile Datei in anderer App öffnen",
    "mobile Dateiverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosya öffnet Cloud-Dateien in anderen Apps über den Teilen-Dialog des Betriebssystems. In der Vorschau wählen Sie dafür **Mehr** → **Teilen über…**. Eine eigene Schaltfläche **Open in** gibt es nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="In anderer App öffnen: Dateivorschau, More und Share via, Download in den dosya-Cache, Systemauswahl und Prüfung in der gewählten App." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>In anderer App öffnen: Prüfen Sie die Datei, wählen Sie **More** und **Share via…**, warten Sie auf die lokale Kopie, wählen Sie eine kompatible App im Systemdialog und prüfen Sie die Übergabe. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Dateidaten werden zuerst in den dosya-Cache geladen. Liegt dort schon eine uneingeschränkte Kopie der aktuellen Version, wird sie statt eines erneuten Downloads genutzt.

## Schritte

1. Öffnen Sie die Datei und prüfen Sie Namen, Typ, Größe, Vorschau und Workspace-Kontext.
2. Geben Sie bei einer vollständig gesperrten Datei vor der Datenübergabe deren Passwort ein.
3. Wählen Sie **Mehr** → **Teilen über…**. Ohne Downloadberechtigung fehlt diese Aktion.
4. Lassen Sie dosya geöffnet, während die Datei abgerufen wird. Bei großen Dateien kann es dauern, bis der Systemdialog erscheint.
5. Wählen Sie im iOS- oder Android-Teilen-Dialog eine vertrauenswürdige App, die den Dateityp unterstützt.
6. Prüfen Sie in der Ziel-App Namen und Inhalt, bevor Sie die Datei bearbeiten, senden oder eine Quellkopie löschen.

### Zugriffsregeln

Dateien mit `view_only` lassen sich in dosya ansehen, aber nicht per **Teilen über…** übergeben, da dadurch eine herunterladbare Kopie entstünde. Bei `full_lock` bleiben datenabhängige Aktionen bis zu einem gültigen Entsperrtoken ausgeblendet. Verweigert der Server den Download oder fällt das Netzwerk aus, erscheint die erhaltene Fehlermeldung oder **Die Datei ließ sich nicht freigeben.**

Die Ziel-App erhält eine lokale Dateikopie und keinen fortlaufenden Workspace-Zugriff. Änderungen dort ändern die Cloud-Datei nur, wenn die App später eine Ersatzdatei exportiert oder hochlädt.

### Cache und Datenschutz

Uneingeschränkte Dateien können im begrenzten dosya-Datei-Cache bleiben. Daten nur zum Ansehen und gesperrte Dateien werden vorübergehend gespeichert und zwischen Sitzungen bereinigt. Erneut ladbare Cache-Inhalte können Sie unter **Einstellungen** → **Speicher** leeren, ohne die Cloud-Datei zu löschen.

Welche Ziele erscheinen, bestimmt die Systemauswahl. Fehlt eine App, prüfen Sie, ob sie installiert ist und die Dateiendung oder den MIME-Typ unterstützt. dosya kann eine inkompatible App nicht als Ziel verfügbar machen.

## Erwartetes Ergebnis

Die gewählte kompatible App erhält die gewünschte Datei vollständig über den Systemdialog. Das Original bleibt in dosya. Die übergebene Kopie ist unabhängig davon. Bei eingeschränkten Dateien wird **Teilen über…** nicht angeboten.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Datei auf dem Mobilgerät herunterladen](/files/mobile-download-file)

---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "de",
  "revision": 1,
  "title": "WebDAV sicher trennen und neu verbinden",
  "summary": "Beenden Sie aktive WebDAV-Schreibzugriffe. Trennen Sie das dosya-Volume über Client oder Betriebssystem und verbinden Sie ohne doppelte Mounts oder Datenverlust neu.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/pages/webdav/[...path].ts quellengeprüft. Keinen Betriebssystem-Mount in Produktion getrennt.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV sicher neu mounten",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
Wird während eines laufenden PUT getrennt, lässt das die lokale App möglicherweise im Unklaren, ob der Upload gespeichert wurde. dosya prüft deklariertes Content-Length, optionale Prüfsumme, Kontingent, Richtlinie, Sperren und Vorbedingungen, bevor eine Datei oder Version endgültig gespeichert wird. Warten Sie auf die fertige Clientantwort und prüfen Sie zuerst das Ziel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Vier Schritte: Synchronisierung pausieren und Mount-Dateien schließen, fertige Schreibzugriffe prüfen, normal trennen und einmal zum geprüften Workspace neu verbinden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Synchronisierung pausieren und Mount-Dateien schließen, fertige Schreibzugriffe prüfen, normal trennen und einmal zum geprüften Workspace neu verbinden. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein Neu-Mount ändert die Clientverbindung, nicht dosya-Inhalte. Er kann Clientlisten erneuern oder einen Endpunkt ersetzen. Widerrufene API-Schlüssel, Rollenablehnung, falsche Workspace-Bindung, Inhaltssperre oder gescheiterter Upload werden so nicht behoben.

## Schritte

1. Pausieren Sie Synchronisierungsaufträge und fügen Sie dem Volume keine Arbeit hinzu. Schließen Sie direkt geöffnete Mount-Dokumente, damit Apps während des Trennens nicht im Hintergrund erneut speichern.
2. Warten Sie, bis Uploads und Downloads weder laufen noch ausstehen, wiederholt werden oder im Konfliktzustand sind. Prüfen Sie letzte Schreibzugriffe in dosya **Dateien** nach Workspace, Ordner, Name und Größe.
3. Notieren Sie den benannten Endpunkt und die Konto-E-Mail, ohne das API-Schlüsselpasswort in Notizen zu kopieren. Prüfen Sie die gewünschte Workspace-ID `ws_…`.
4. Nutzen Sie im WebDAV-Client oder Betriebssystem die normale Aktion **Disconnect**, **Eject** oder **Unmount**. Beenden Sie den Client nicht erzwungen, sofern sein Wiederherstellungsablauf die Verbindung nicht bereits als geschlossen meldet.
5. Prüfen Sie, ob das alte Volume verschwindet und kein Prozess weiter Übertragungen meldet. Wenn das Betriebssystem das Volume als belegt meldet, suchen Sie nach einer geöffneten Datei oder einem Prozess, statt das Entfernen zu erzwingen.
6. Verbinden Sie einmal mit geprüftem Endpunkt und aktuellem API-Schlüssel. Öffnen Sie **All** oder den gebundenen Stamm. Prüfen Sie eine bekannte Datei und das zuletzt geschriebene Element. Entfernen Sie doppelt gespeicherte Verbindungen erst nach einem stabilen, richtigen Mount.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht mit Netzlaufwerktitel, benannter Mount-Adresse und Browse nach erneutem Verbinden." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht mit Netzlaufwerktitel, benannter Mount-Adresse und Browse nach erneutem Verbinden. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

401 beim Neu-Mount verlangt Löschen oder Ersetzen alter Basic-Zugangsdaten. 403 betrifft API-Schlüssel, Bedingungen, Workspace, Mitgliedschaft, Rolle oder virtuelle Ansichten. 423 betrifft gesperrten Inhalt. Eine alte Ordnerliste kann einmaliges Aktualisieren und bis zu 60 Sekunden Servercache-Frist brauchen.

War ein Upload vor dem Trennen ungewiss, prüfen Sie Versionen und Bytegröße vor erneutem Hochladen. Wiederholtes PUT an einen belegten Namen kann eine neue aktuelle Version erzeugen. Behalten Sie die lokale Quelle, bis der Serverzustand feststeht.

## Erwartetes Ergebnis

Das ursprüngliche Volume ist ohne offene Zugriffe sauber getrennt. Ein geprüfter Mount verbindet zum gewünschten Workspace. Bekannte Dateien und abgeschlossene Schreibzugriffe stehen an den erwarteten Pfaden. Es gab keine doppelten Wiederholungen als Ersatz für die Prüfung, ob gespeichert wurde.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [WebDAV-Sperr- und Berechtigungsfehler beheben](/integrations/webdav-lock-permission-errors)

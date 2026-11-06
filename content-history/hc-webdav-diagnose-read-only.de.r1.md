---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "de",
  "revision": 1,
  "title": "Einen nur lesenden WebDAV-Mount untersuchen",
  "summary": "Prüfen Sie, warum ein dosya-WebDAV-Mount nur lesbar ist: API-Schlüsselumfang, Workspace-Rolle, virtuelle Zielansicht, Ordneranker und Inhaltssperren.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/get.ts quellengeprüft. Keinen Produktionsschreibzugriff versucht.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "Nur lesenden WebDAV-Mount untersuchen",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Ein Mount kann Dateien auflisten und Änderungen aus mehreren unabhängigen Gründen ablehnen. Der API-Schlüssel kann **Nur lesbar** sein. Der Rolle im Workspace können Upload-, Erstellungs-, Umbenennungs-, Verschiebe- oder Löschberechtigungen fehlen. Das Ziel kann eine nur lesbare virtuelle Ansicht sein. Datei, übergeordneter Ordner, Vault oder WordPress-Sicherung können gesperrt sein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Vier Schritte: abgelehnte WebDAV-Aktion erfassen, API-Schlüsselumfang zum Verb prüfen, unter All oder im gebundenen Dateibaum testen und Produktsperren prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: abgelehnte WebDAV-Aktion erfassen, API-Schlüsselumfang zum Verb prüfen, unter All oder im gebundenen Dateibaum testen und Produktsperren prüfen. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Bei einem ungebundenen Mount ist **All** der echte beschreibbare Dateibaum. **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind flache Ansichten mit reinem Lesezugriff, selbst wenn dieselbe Datei über **All** änderbar ist. Ordnergebundene Mounts haben keine reservierten virtuellen Ansichten. Ein echter Ordner namens Documents bleibt dort gewöhnlich.

## Schritte

1. Wiederholen Sie eine harmlose Aktion mit eindeutig benanntem, leerem Ordner oder einer kleinen Datei. Erfassen Sie HTTP-Code oder Clienttext. Notieren Sie, ob Auflisten, Download, Upload, Ordnererstellung, Umbenennen, Verschieben oder Löschen scheiterte.
2. Prüfen Sie unter **Profil → API-Schlüssel** den unter **Berechtigung** angezeigten Umfang des API-Schlüssels. **Nur lesbar** kann weder PUT, MKCOL, MOVE, DELETE noch LOCK. **Nur Upload** kann hochladen, aber nicht herunterladen. MOVE/Umbenennen und DELETE brauchen **Vollzugriff**.
3. Prüfen Sie WebDAV-Auswahl, Workspace-/Ankerzugriff sowie IP-, Aktivzeit-, Nutzungs-, Größen- und Parallelitätsbedingungen. Die Workspace-Rolle muss WebDAV und genau die angefragte Dateiaktion erlauben.
4. Beginnt der Pfad mit einer virtuellen Ansicht, testen Sie erneut unter **All** im echten Dateiordner. Erfolgreiches Lesen aus **Documents** oder **Shared** belegt keine Schreibfähigkeit dieser Ansichten.
5. Prüfen Sie Ziel und Elternordner auf Sperren. dosya liefert 423 bei gesperrter Datei, versiegeltem übergeordnetem Ordner, gesperrter Sicherung oder einem Ziel, das keine neuen Inhalte annimmt. Entsperren braucht den zuständigen Produktablauf, kein WebDAV-LOCK-Token.
6. Wiederholen Sie den Test einmal nach Behebung der Ursache. Aktualisieren Sie Client und dosya-Dateiansicht. Entfernen Sie das Testelement erst, wenn Erstellung oder Upload sicher gespeichert wurde.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Seite: Der Schritt Browse nennt nach dem Verbinden „Open, edit, save files“." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Seite: Der Schritt Browse nennt nach dem Verbinden „Open, edit, save files“. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Häufige genaue Servermeldungen: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view**, **This role is not permitted to use WebDAV**. 412 betrifft eine Vorbedingung bei geändertem Zustand, keinen nur lesenden Zugriff. 429 ist ein Anfrage- oder Nutzungslimit. Beachten Sie `Retry-After`.

Breiterer API-Schlüsselumfang umgeht weder restriktive Workspace-Rollen noch Inhaltssperren. Nutzen Sie vorzugsweise einen eigenen API-Schlüssel nur mit den vom Client benötigten Aktionen.

## Erwartetes Ergebnis

Die genaue ablehnende Ursache in API-Schlüssel, Rolle, Pfad, Bedingung oder Sperre ist ermittelt. Nach berechtigter Korrektur gelingt ein entbehrlicher Schreibtest unter **All** oder im gebundenen Dateibaum und erscheint in dosyas Dateiansicht. Andernfalls bleibt der Mount bewusst nur lesbar.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [WebDAV-Sperr- und Berechtigungsfehler beheben](/integrations/webdav-lock-permission-errors)

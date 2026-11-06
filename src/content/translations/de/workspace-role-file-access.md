---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "de",
  "revision": 1,
  "title": "Dateizugriff in einer benutzerdefinierten Rolle erlauben",
  "summary": "Richten Sie Datei-, Ordner- und Seitenberechtigungen einer benutzerdefinierten Rolle ein. Testen Sie Durchsuchen, Upload, Download, Umbenennen und Löschen ohne übermäßigen Zugriff.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts und packages/test-harness/tests/folders-crud.int.test.ts geprüft. Keine Produktionsrolle geändert.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "Workspace-Rolle mit Dateizugriff",
    "benutzerdefinierte Workspace-Rollen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
Dateizugriff kombiniert Seiten- und Aktionsberechtigungen. **Dateien aufrufen** öffnet den Dateibrowser. Das erlaubt nicht automatisch Upload, Download, Umbenennen, Ordnererstellung oder Löschen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Rolle für Dateizugriff einrichten: Seitenzugriff, getrennte Datei- und Ordneraktionen, eigene oder beliebige Dateien löschen und vorenthaltene Aktion testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erlauben Sie Dateiseite und jede nötige Aktion ausdrücklich. Testen Sie destruktive Grenzen mit entbehrlichen Inhalten. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die bearbeitende Person braucht **Rollen verwalten** und darf nur eigene Berechtigungen aktivieren.
- Nutzen Sie Testmitglied und entbehrlichen Dateibaum. Zugewiesener Stammordner, ausgeblendete Elemente, Sperren und Rollenbedingungen gelten weiter.
- Unterscheiden Sie bewusst **Eigene Dateien löschen** und **Beliebige Datei löschen**.

## Schritte

1. Öffnen Sie die benutzerdefinierte Rolle unter **Bearbeitung der benutzerdefinierten Rolle**. Scrollen Sie zu **Dateien**, **Ordner** und **Seitenzugriff**.
2. Aktivieren Sie für nötiges Durchsuchen der Dateiseite **Dateien aufrufen**.
3. Wählen Sie je nach Aufgabe aus **Dateien hochladen**, **Dateien herunterladen**, **Dateien umbenennen**, **Ordner erstellen** und **Ordner umbenennen**.
4. Erlauben Sie **Eigene Dateien löschen** nur für selbst erstellte Inhalte. **Beliebige Datei löschen** ist nur für vertrauenswürdige Bereinigungsaufgaben gedacht.
5. Wählen Sie **Speichern** und warten Sie auf **Rolle aktualisiert**. Laden Sie nach Cache-Abgleich die Sitzung des Testmitglieds neu.
6. Testen Sie Durchsuchen und jede geplante Aktion. Eine vorenthaltene Aktion auf entbehrlichen Inhalten muss abgelehnt werden.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referenz zum Dateizugriff: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Dateizugriff: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unabhängige Schalter

**Upload aufrufen** regelt die Uploadseite gesondert. **Dateien und Ordner sperren** und **Dateien und Ordner ausblenden** sind Verwaltungsrechte, die Dateibrowsen nicht einschließt. Protokollzugriff braucht zusätzlich **WebDAV verwenden**, **S3-Gateway verwenden** oder **SFTP-Zugriff**.

Ändern der Rolle betrifft alle aktuellen Rolleninhaber. Berechtigungsentzug macht frühere Uploads, Umbenennungen, Freigaben oder Verschiebungen in den Papierkorb nicht rückgängig.

## Erwartetes Ergebnis

Das Mitglied öffnet nur geplante Seiten und führt genau die gewählten Datei- und Ordneraktionen aus. Destruktive oder Verwaltungsaktionen bleiben andernfalls unsichtbar oder gesperrt.

## Fehlerbehebung

**Dateien ist nicht verfügbar.** Aktivieren Sie **Dateien aufrufen** zusätzlich zu nötigen Aktionsberechtigungen.

**Upload wird trotz Dateien hochladen abgelehnt.** Prüfen Sie **Upload aufrufen** für die Webseite, Workspace-Kontingent, Dateiregeln, Rollengrenzen und Ordnerumfang.

**Löschen geht nur teilweise.** **Eigene Dateien löschen** gilt nur für eigene Uploads. Nutzen Sie **Beliebige Datei löschen** nur für nötigen umfassenderen Löschzugriff.

## Weitere Anleitungen

- [Rollen verstehen](/workspaces/roles)
- [Mitgliedsrolle ändern](/workspaces/workspace-change-role)

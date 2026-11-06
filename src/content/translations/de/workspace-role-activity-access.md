---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "de",
  "revision": 1,
  "title": "Aktivitätszugriff in einer benutzerdefinierten Rolle erlauben",
  "summary": "Erlauben Sie der Rolle Workspace-weiten Aktivitätszugriff. Prüfen Sie Seite und zulässige forensische Felder. Datenschutzgrenzen für verborgene Ressourcen bleiben bestehen.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts und packages/test-harness/tests/activity.int.test.ts geprüft. Keine Produktionsrolle bearbeitet.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "Workspace-Rolle mit Aktivitätszugriff",
    "benutzerdefinierte Workspace-Rollen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Aktivitätsprotokoll ansehen** erlaubt Workspace-weite Protokolleinsicht. Ohne diese Berechtigung antwortet der volle Aktivitätsendpunkt mit 403. Die Team-Seitenleiste zeigt nur eigene Ereignisse des aktuellen Mitglieds.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Aktivitätsrolle: Seitenberechtigung, Speicherbestätigung, Aktions- und Mitgliederfilter sowie Schutz verborgener Ressourcennamen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Aktivitätsprotokoll ansehen** steuert den Seitenzugriff. Der Aktionsfilter funktioniert auch ohne Mitgliederliste. Für den Mitgliederfilter ist zusätzlich **Teammitglieder ansehen** erforderlich. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die bearbeitende Person braucht **Rollen verwalten** und selbst **Aktivitätsprotokoll ansehen**, um es zu vergeben.
- **Aktivitätsprotokoll ansehen** regelt die Aktivitätsseite. Ordnerbeschränkte Mitglieder dürfen sie trotzdem nicht Workspace-weit öffnen.
- Aktivität kann private IP-, Geräte-, Sitzungs- und Betriebsmetadaten enthalten.

## Schritte

1. Öffnen Sie **Workspace-Einstellungen → Rollen und Berechtigungen** und wählen Sie bei der gewünschten benutzerdefinierten Rolle **Bearbeiten**.
2. Aktivieren Sie unter **Allgemeines zum Workspace** den Schalter **Aktivitätsprotokoll ansehen**. Prüfen Sie unnötige sensible Berechtigungen der Rolle.
3. Wählen Sie **Speichern** und warten Sie auf **Rolle aktualisiert — Die Rolle und ihre Berechtigungen wurden gespeichert.**
4. Weisen Sie die Rolle bei Bedarf einem kontrollierten Testmitglied zu. Warten Sie etwa 60 Sekunden und laden Sie dessen Sitzung neu.
5. Öffnen Sie **Aktivitätsprotokoll** und filtern Sie mit **Aktion**. Nutzen Sie **Mitglied** nur mit zusätzlichem **Teammitglieder ansehen**.
6. Klappen Sie ein bekanntes Ereignis auf. Zulässiger Kontext muss erscheinen, verborgene oder gesperrte Ressourcennamen bleiben zurückgehalten.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referenz zum Aktivitätszugriff: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Aktivitätszugriff: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Folgen für den Zugriff

Definitionsänderungen betreffen alle Mitglieder mit dieser benutzerdefinierten Rolle. Berechtigungsänderungen erzeugen Mitteilungen über gewonnene und verlorene Fähigkeiten. Die Aktivitätsseite lädt jeweils 30 Einträge und bietet Kategorie-, Mitglieder- und Aktionsfilter.

Die Berechtigung umgeht weder Dateisichtbarkeit noch Sperren oder Ordnerumfang. Sie liefert Protokollkontext, erlaubt aber nicht, die Zielressource zu öffnen oder wiederherzustellen. **Teammitglieder ansehen** füllt nur den Mitgliederfilter. Der Aktionsfilter geht auch ohne diese Berechtigung.

## Erwartetes Ergebnis

Das Testmitglied kann die volle Aktivitätsseite laden, filtern und zulässige Details prüfen. Andere Zugriffskontrollen schließen Namen und Inhalte weiterhin aus.

## Fehlerbehebung

**You don’t have permission to view workspace activity.** Die Rolle ist noch nicht überall wirksam, der Schalter nicht gespeichert oder der falsche Workspace aktiv.

**Die Aktivitätsseite bleibt gesperrt.** Prüfen Sie den gespeicherten Wert **Aktivitätsprotokoll ansehen**. Entfernen Sie die Ordnerbeschränkung nur für wirklich nötige Workspace-weite Protokolleinsicht.

**Der Mitgliederfilter hat keine Auswahl.** Ergänzen Sie **Teammitglieder ansehen** nur bei nötiger Workspace-Mitgliederliste. Kategorie und Aktion funktionieren ohne diese Berechtigung.

**Ein Feld fehlt.** Nicht jedes Ereignis erfasst jeden forensischen Wert. Die serverseitige Datenschutzprüfung kann ihn bewusst entfernen.

## Weitere Anleitungen

- [Rollen verstehen](/workspaces/roles)
- [Mitgliedsrolle ändern](/workspaces/workspace-change-role)

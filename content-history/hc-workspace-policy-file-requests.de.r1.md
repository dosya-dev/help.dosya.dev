---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfragen unter Workspace-Richtlinien prüfen",
  "summary": "Begrenzen Sie Dateianfragen durch Rollen und Anfragegrenzen. Prüfen Sie bei Gast-Uploads Ordner, Dateianzahl, Größe, Typ und Gültigkeit.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts und packages/test-harness/tests/file-requests.int.test.ts geprüft. Keine Produktionsanfrage erstellt.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "Workspace-Richtlinie für Dateianfragen",
    "Workspace-Richtlinien durchsetzen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosya hat keinen Workspace-weiten Schalter zum Deaktivieren von Dateianfragen. Begrenzen Sie diesen öffentlichen Uploadkanal durch Rollenberechtigungen, Zielumfang und einzeln gespeicherte Anfragegrenzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Dateianfragerichtlinie: Rollenberechtigungen, sicheres begrenztes Ziel, Anfragegrenzen und erlaubten Upload prüfen, dann widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie minimale Berechtigungen und klare Grenzen. Negative oder nicht ganzzahlige Dateianzahlen werden vor dem Test der temporären öffentlichen URL abgelehnt. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Erstellen erfordert **Dateien hochladen**, da die URL Gästen ohne Anmeldung Upload-Berechtigungen überträgt.
- Auflisten nutzt **Eigene Freigabelinks ansehen** oder **Alle Freigabelinks ansehen**. Ordnerbeschränkung filtert auch sichtbare Ziele.
- Nutzen Sie ein Testziel außerhalb von Vault und vollständig gesperrten Ordnern.

## Schritte

1. Öffnen Sie den Editor für eigene Rollen. Legen Sie fest, wer **Dateien hochladen** haben und eigene oder alle Freigabedatensätze sehen darf.
2. Speichern Sie die Rolle mit minimalen Berechtigungen. Lassen Sie ein zugewiesenes Testmitglied neu laden.
3. Öffnen Sie **Dateianfragen**. Erstellen Sie eine Testanfrage für einen aktiven Ordner im erlaubten Umfang.
4. Setzen Sie einen klaren Titel sowie nötige Gültigkeit, maximale Dateianzahl und -größe, Erweiterungs-Positivliste, Passwort und Empfängeradressen.
5. Öffnen Sie die Gast-URL privat. Laden Sie je eine erlaubte Probe und eine Probe über einer gewählten Grenze hoch.
6. Nur die erlaubte darf im Ziel erscheinen. Widerrufen Sie dann die Anfrage, damit die öffentliche URL keine Dateien mehr annimmt.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referenz für Dateianfragenrichtlinien: dosya-Workspace-Richtlinien für Freigaben, Sicherheit und Mitgliedsaktionen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz für Dateianfragenrichtlinien: dosya-Workspace-Richtlinien für Freigaben, Sicherheit und Mitgliedsaktionen. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Durchgesetzte Grenzen

Ein Passwort braucht mindestens acht Zeichen. Negative Gültigkeits- oder Größenwerte sowie negative oder nicht ganzzahlige Dateianzahlen werden abgelehnt. Bis zu 100 gültige Empfängeradressen werden verarbeitet. Reservierte Dienstadressen werden abgelehnt, nicht still übersprungen.

Das Anfrageziel darf weder fehlen noch zu einem fremden Workspace gehören, ausgeblendet sein, im Vault liegen oder vollständig gesperrt sein. Ein ordnerbeschränkter Ersteller bleibt im Unterbaum. Gast-Uploads unterliegen auch Workspace-Regeln für Erweiterungen, Größe, Speicher, Parallelität und Sperren.

## Erwartetes Ergebnis

Das befugte Mitglied erstellt und sieht nur vorgesehene Anfragen. Die gültige Gastdatei landet im gewählten Unterbaum. Die ungültige Probe wird abgelehnt. Widerruf schließt die URL.

## Fehlerbehebung

**You don’t have upload permission in this workspace.** Ergänzen Sie **Dateien hochladen** nur, wenn die Rolle Gast-Uploads delegieren soll.

**Destination folder not found** oder **folder_locked.** Wählen Sie ein sichtbares aktives Ziel außerhalb von Vault und vollständigen Sperren.

**Die Anfrageliste ist leer.** Das Mitglied hat weder **Eigene Freigabelinks ansehen** noch **Alle Freigabelinks ansehen**, oder der Ordnerumfang schließt diese Ziele aus.

## Weitere Anleitungen

- [Workspace-Richtlinien festlegen](/workspaces/policies)
- [Rollen wählen](/workspaces/roles)

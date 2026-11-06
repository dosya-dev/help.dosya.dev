---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierung bei vollem Workspace-Speicher fortsetzen",
  "summary": "Ermitteln Sie das genaue Konto-, Workspace- oder Mitgliedslimit. Geben Sie Speicher frei oder erhöhen Sie die Kapazität und prüfen Sie den zuvor blockierten Desktop-Upload.",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/main/sync/remote-client.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx, apps/desktop/src/renderer/pages/SettingsPage.tsx und apps/desktop/src/renderer/pages/FileBrowserPage.tsx geprüft. Speicherlimits im Produktivbetrieb wurden nicht geändert.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "Workspace-Kontingent bei Desktop-Synchronisierung",
    "Fehlerdetails der Desktop-Synchronisierung",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
Ein Desktop-Upload kann am Tarif des Kontoinhabers, an einer Workspace-Speichergrenze oder an einem Mitgliedslimit scheitern. Die genaue Servermeldung zeigt, welche Kapazität sich ändern muss.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="Vier Schritte bei Kontingentblockade: genaue Grenze kopieren, betroffenen Speicherumfang bestimmen, bestätigte Trash-Inhalte nötigenfalls endgültig löschen und Cloud-Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beheben Sie vor Retry für das Paar das benannte Konto-, Workspace- oder Mitgliedslimit. Prüfen Sie dann Pfad und Größe des betroffenen Uploads. <a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Öffnen Sie die Datei unter **Synchronisierung**. Bewahren Sie die vollständige Meldung auf. Häufige Meldungen sind:

Unveränderte Servermeldungen:

- **You've used {used} of {limit} across all your workspaces. Empty the trash to free up space, or upgrade...**
- **This workspace has a {capGb} GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.**
- **You've reached your {N} GB per-member storage limit**
- **Another upload just filled the remaining space - try again.**

Die Speicheransichten für Workspace und Konto zeigen Belegung, freie Kapazität und Grenze. Papierkorbinhalte belegen weiter Kapazität, bis sie endgültig gelöscht werden.

## Schritte

1. Kopieren Sie Dateipfad, Dateigröße in Byte und die vollständige Kontingentmeldung aus der Desktop-Fehlerzeile.
2. Öffnen Sie die Speicherbelegung des benannten Kontos oder Workspaces. Prüfen Sie, ob der Inhabertarif, die Workspace-Grenze oder das Mitgliedskontingent ausgeschöpft ist.
3. Löschen Sie nur sicher entbehrliche Papierkorbinhalte endgültig. **Endgültig löschen** lässt sich nicht rückgängig machen.
4. Bitten Sie für mehr Kapazität einen Workspace-Inhaber oder Admin, die geltende Workspace- oder Mitgliedseinstellung zu erhöhen. Oder lassen Sie den Kontoinhaber seinen Tarif erweitern.
5. Kehren Sie zu **Synchronisierung** zurück. Wählen Sie die einzige Schaltfläche **Wiederholen** des Paars erst, wenn alle aufgeführten Fehler für einen neuen Versuch bereit sind. Nutzen Sie **Jetzt synchronisieren** nur, wenn keine Dateifehlerliste mehr vorliegt.
6. Prüfen Sie den Upload am Cloud-Pfad und seine erwartete Größe. Kontrollieren Sie, ob der Kontingentfehler unter **Probleme** verschwunden ist.

Ein Kapazitätskonflikt kann entstehen, wenn ein anderer Upload zwischen Messung und Abschluss die letzten freien Bytes belegt. Prüfen Sie vor dem erneuten Versuch die aktuelle Belegung.

## Erwartetes Ergebnis

Reicht die Kapazität unter der geltenden Grenze aus, wird der Upload aus der Warteschlange abgeschlossen und der Desktop-Fehler verschwindet. Die Cloud-Datei bestätigt abschließend Pfad und Größe.

Darf nur ein Inhaber oder Admin die Einstellung ändern, senden Sie als Mitglied die genaue Meldung und die gewünschte Dateigröße an diese Person. Wiederholtes **Wiederholen** erhöht den Speicher nicht.

## Weitere Anleitungen

- [Synchronisierungsfehler prüfen](/desktop/sync-issues)
- [Konflikte lösen](/desktop/sync-conflicts)


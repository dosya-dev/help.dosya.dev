---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "de",
  "revision": 1,
  "title": "Details eines Aktivitätsereignisses prüfen",
  "summary": "Klappen Sie eine Workspace-Protokollzeile für Zeit, Quelle, Ergebnis, Ressource, Gerät und verfügbare Kennungen auf. Verborgene Namen bleiben ausgeblendet.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts und packages/test-harness/tests/activity.int.test.ts geprüft. Produktionsverhalten nicht geändert.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "Aktivitätsereignisdetails prüfen",
    "Workspace-Aktivitätsprotokoll",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Aufgeklappte Aktivitätszeilen liefern Kontext für die Untersuchung. Die API hält Felder und Ressourcennamen zurück, die das Mitglied nicht erhalten darf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Aktivitätsprüfung: Filterberechtigungen, genaue Zeit, erhaltene forensische Felder und heutiger Ressourcenzustand." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Filtern Sie die Liste, öffnen Sie eine Zeile und notieren Sie nur zurückgegebene Felder. Vergleichen Sie die aktuelle Ressource, ohne das historische Ergebnis umzuschreiben. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Wählen Sie den richtigen Workspace und öffnen Sie **Aktivitätsprotokoll**.
- Ihre Rolle benötigt die Berechtigung **Aktivitätsprotokoll ansehen**. Ordnerbeschränkte Mitgliedschaften dürfen die Workspace-weite Seite nicht öffnen.
- Halten Sie die ungefähre Zeit, Person, Aktion oder Ressourcennamen bereit. Die Seite lädt 30 Zeilen je Seite.

## Schritte

1. Grenzen Sie die Liste mit **Kategorie**, **Mitglied** und **Aktion** ein. Nach Filteränderungen wird Seite 1 angezeigt.
2. Wählen Sie die zu Person, relativer Zeit, Aktion und sichtbarem Ressourcennamen passende Zeile.
3. Klappen Sie die Zeile auf und lesen Sie unter **Zeitpunkt** den lokalen absoluten Zeitstempel und das relative Alter.
4. Notieren Sie **Herkunft**, **Gerät**, **Quelle** und **Ergebnis** nur, wenn diese Angaben sichtbar sind. Fehlenden Kontext rekonstruiert der Client nicht.
5. Kopieren Sie tatsächlich gezeigte Werte von **Ressource** oder **Sitzung**. Halten Sie IP und Sitzungswerte privat.
6. Öffnen Sie die verlinkte Ressource, falls verfügbar. Vergleichen Sie den heutigen Zustand mit dem erfassten Ergebnis, bevor Sie Schlussfolgerungen ziehen.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Referenz zur Ereignisprüfung: dosya-Workspace-Activity-log mit Category-, Member- und Action-Filtern." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Ereignisprüfung: dosya-Workspace-Protokoll mit Filtern für Kategorie, Mitglied und Aktion. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Mögliche erweiterte Angaben

**Herkunft** zeigt die erfasste Quell-IP und, falls verfügbar, ungefähre Angaben zur Stadt und zum Land. **Gerät** wird aus dem User-Agent ermittelt. **Ergebnis** kann einen Grund enthalten. Fehler und Ablehnung erhalten auch eine Markierung. Nicht jedes Ereignis enthält jedes Feld.

Fehlt der erforderliche Aktivitätszugriff, entfernt der Server bei Ereignissen anderer Mitglieder sensible forensische Felder. Namen verborgener oder gesperrter Ressourcen können fehlen; das Ereignis bleibt. Ein Protokolleintrag erfasst ein Anfrageergebnis. Er ist weder eine Momentaufnahme einer Datei noch ein Paketmitschnitt oder ein Wiederherstellungswerkzeug.

## Erwartetes Ergebnis

Das Ereignis lässt sich anhand von Person, Aktion, absoluter Zeit und erlaubtem Kontext einordnen. Zugriffsbeschränkte Namen und forensische Werte bleiben ausgeblendet. Die aktuelle Ressource wird gesondert geprüft.

## Fehlerbehebung

**Das Aktivitätsprotokoll ließ sich nicht laden.** Prüfen Sie **Aktivitätsprotokoll ansehen**, lassen Sie die Ordnerbeschränkung durch einen befugten Admin entfernen und wählen Sie **Wiederholen**.

**Keine Aktivitäten gefunden.** Wählen Sie **Filter leeren** und blättern Sie zu älteren Ergebnissen zurück.

**Ein Ressourcenname fehlt.** Ein aktives oder gelöschtes Ziel kann ausgeblendet oder hinter einer Ordnersperre liegen. Ereignisse endgültig entfernter Dateien und Ordner behalten die erfassten Namen. Unaufgelöste Link- oder Gruppenziele werden vorsorglich entfernt.

## Weitere Anleitungen

- [Workspace-Aktivität lesen](/workspaces/activity)
- [Workspace-Rollen verstehen](/workspaces/roles)

---
{
  "articleId": "hc-workspace-storage-allocation",
  "locale": "de",
  "revision": 3,
  "title": "Workspace-Speicherzuteilung prüfen",
  "summary": "Vergleichen Sie Kontospeicheranspruch, eigene Workspace-Belegung und gesetzte Obergrenzen. Erkennen Sie, welche Grenze den nächsten Upload blockiert.",
  "category": "workspaces",
  "articleSlug": "storage-allocation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/quota.ts, plans.ts, pages/api/workspaces/[id]/index.ts und settings.ts sowie apps/web/src/pages/settings.tsx und create-workspace.tsx geprüft. Keine Produktionsaktion.",
  "related": [
    "hc-workspace-policies",
    "hc-storage-usage",
    "hc-plan-upgrade-storage"
  ],
  "keywords": [
    "Workspace-Speicher",
    "Speicherzuteilung",
    "Workspace-Obergrenze",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "347bbc368829ced0c1d53638a0a227ebbb8692964b6285d2a3bf39171ac1af17"
}
---
Wenn zusätzliche Bytes gespeichert werden sollen, prüft dosya zwei Speichergrenzen: den Kontoanspruch des Inhabers und die optionale **Gesamte Workspace-Speicherobergrenze** des aktiven Workspaces. Ein Upload muss beide einhalten.

Eine gesetzte Workspace-Obergrenze begrenzt Uploads, reserviert aber keine Kapazität. Ein unbeschränkter anderer Workspace kann den gemeinsamen Inhaberspeicher nutzen. Alle gesetzten Obergrenzen zusammen dürfen den wirksamen Speicheranspruch des Inhabers nicht übersteigen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" alt="Speicherzuteilung prüfen: Kontoanspruch und Belegung mit der optionalen Gesamtspeicherobergrenze eines Workspaces vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie vor einer Änderung der Grenzen oder einer großen Übertragung, ob der Kontospeicher oder die Workspace-Obergrenze die verfügbare Kapazität stärker begrenzt. <a class="workflow-map-full" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zu vergleichende Werte

| Anzeige | Bedeutung |
| --- | --- |
| **Ihr Speicher** in der Workspace-Übersicht | Kontogrenze, belegte Bytes aller eigenen Workspaces und verbleibender Anspruch. Geteilte Workspaces nutzen nicht Ihren Speicher. |
| **Zusammensetzung Ihres Speichers** | Grundtarif plus zulässige Pakete, Sonderspeicher, aktive Lizenzansprüche und Empfehlungen. Die Summe ist die durchgesetzte Kontogrenze. |
| Workspace **belegt** | Die diesem Workspace zugerechneten Bytes, einschließlich der Inhalte im Papierkorb. |
| **Gesamte Workspace-Speicherobergrenze** | Optionale feste Grenze dieses Workspaces. Ein leeres Feld bedeutet, dass keine eigene Obergrenze gilt. Die Kontogrenze gilt weiterhin. |
| **Noch zuzuteilen: … GB** | Ganze GB, die im Rahmen der festgelegten Workspace-Obergrenzen noch zugeteilt werden können. Dieser Wert entspricht nicht der freien Uploadkapazität. |
| **Speicher pro Mitglied** | Zusätzliche Grenze für die Bytes, die einem hochladenden Mitglied zugerechnet werden, unabhängig von der Workspace-Gesamtgrenze. |


Die Einstellungen nennen die Einheit **GB**. Durchgesetzt wird 1 GB = 1.073.741.824 Bytes. Obergrenzen werden als ganze GB gespeichert. Neue Uploads über einer Grenze werden abgewiesen. Gleichheit ist erlaubt.

## Schritte

1. Öffnen Sie die Workspace-Auswahl und **Workspace-Übersicht**.
2. Notieren Sie **belegt**, **… von … frei** und die Quellen unter **Zusammensetzung Ihres Speichers**. Diese Werte umfassen nur eigene Workspaces. **Mit Ihnen geteilt** nutzt den Speicher des jeweiligen Inhabers.
3. Öffnen Sie den gewünschten eigenen Workspace und **Einstellungen → Obergrenzen**.
4. Lesen Sie **Gesamte Workspace-Speicherobergrenze**, **Speicher pro Mitglied** und **Noch zuzuteilen: … GB**. Unterscheiden Sie ein leeres Grenzfeld von null.
5. Berechnen Sie die verbleibende Workspace-Kapazität als `cap bytes − workspace used bytes` und die Kontokapazität als `account limit − usage across owned workspaces`.
6. Der kleinere nicht negative Wert steht hier zur Verfügung. Ein paralleler Upload an anderer Stelle kann den verbleibenden Kontospeicher vor Ihrer Übertragung verringern.
7. Tragen Sie nötige Änderungen als ganze GB ein und speichern Sie die Zeile. Inhaber und Admins sind dazu berechtigt. Für eine eigene Rolle sind **Einstellungen aufrufen** und **Gesamte Speicherobergrenze ändern** erforderlich.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Workspace-Obergrenzen als Referenz für Gesamtspeicher, Speicher pro Mitglied und noch zuzuteilende GB." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Obergrenzen des aktiven Workspaces gelten getrennt vom Inhaberanspruch in der Workspace-Übersicht. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Nach Änderung einer Obergrenze

- Eine engere Obergrenze gilt für neue zusätzliche Bytes, sobald der Einstellungscache ungültig ist. Vorhandene Dateien werden nicht gelöscht.
- Bei bereits höherer Belegung warnen die Einstellungen: **Dieser Workspace nutzt … und überschreitet damit seine Obergrenze von … GB. Neue Uploads sind gesperrt, bis die Nutzung wieder darunter liegt. Durch Leeren des Papierkorbs wird dafür Speicher frei.**
- Eine engere Grenze kann eine nicht mehr passende ausstehende temporäre Speicherfreigabe widerrufen. Widerruf und Grenzänderung werden gemeinsam gespeichert.
- Wenn Sie **Gesamte Workspace-Speicherobergrenze** leeren, entfernen Sie nur diese Workspace-Grenze. Der Tarif des Inhabers wird dadurch nicht erhöht; Mitgliedsgrenzen bleiben bestehen.
- Andere Workspace-Admins erhalten eine deduplizierte Änderungsbenachrichtigung. Die Aktion erscheint auch im Aktivitätsprotokoll.

## Zuteilungsfehler beheben

**All … GB of your plan is already allocated to workspace limits. Lower another workspace's limit or upgrade your plan.** Die gesetzten Obergrenzen belegen den ganzen Anspruch. Senken Sie eine Grenze in einem anderen eigenen Workspace oder ergänzen Sie Speicher.

**You can allocate at most … GB more (… of … GB already allocated to workspace limits).** Tragen Sie höchstens den verbleibenden Betrag ein. Beim Bearbeiten wird die alte Zuteilung dieses Workspaces vor der Prüfung der neuen Zuteilung wieder freigegeben.

**This workspace has a … GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** Löschen Sie genug Papierkorbinhalt endgültig, verringern Sie die Übertragung oder erhöhen Sie die Grenze.

**You've used … of … across all your workspaces.** Hier begrenzt der Kontoanspruch den verfügbaren Speicher zuerst. Inhalte des aktiven Workspaces geben erst nach endgültiger Löschung Speicher frei. Das Verschieben in einen anderen eigenen Workspace senkt die Kontobelegung nicht.

## Erwartetes Ergebnis

Sie erkennen die Grenze vor dem nächsten Upload: Inhaberanspruch, Workspace-Gesamtgrenze oder Mitgliedergrenze. Eine gespeicherte Grenze sehen Sie nach dem Neuladen. Ein kleiner Testupload erhöht die Belegung im gewünschten Workspace, darf aber weder die Workspace-Gesamtgrenze noch die verbleibende Kontokapazität des Inhabers überschreiten.

## Weitere Anleitungen

- [Workspace-Richtlinien setzen](/workspaces/policies)
- [Speichernutzung verstehen](/uploading/storage-usage)
- [Speicher ergänzen](/account/upgrade-storage)

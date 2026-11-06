---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "de",
  "revision": 1,
  "title": "Belegten und verfügbaren Workspace-Speicher vergleichen",
  "summary": "Berechnen Sie verfügbare Kapazität aus optionaler Workspace-Obergrenze und Inhaberkonto. Vergleichen Sie den kleineren Rest mit der geplanten Übertragung.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts und apps/api/src/lib/upload/measured-quota.ts geprüft. Produktionsspeicher nicht verändert.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "Freien Workspace-Speicher berechnen",
    "Workspace-Speichersteuerung",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
Aktiver Workspace und Inhaberkonto begrenzen die nutzbare Restkapazität. Eine gesetzte Workspace-Obergrenze reserviert keinen Speicher. Andere eigene Workspaces können den gemeinsamen Kontospeicher nutzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Vier Schritte: Kontomenü-Gesamtsumme, Workspace-Belegung und Grenze, Inhaberrest sowie kleinerer Rest mit Freigabenreserve." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Übersichtswerte gelten für den Workspace, Kontosummen stehen im Kontomenü. Temporäre Speicherfreigaben können die angezeigte Restkapazität über die Uploadgrenze heben. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie, ob das abgelesene Konto Inhaber des Workspace ist. Geteilte Workspaces nutzen den Speicher ihres Inhabers.
- Notieren Sie die genauen geplanten Bytes aller hinzukommenden Dateien.
- Papierkorbinhalt zählt bis zur abgeschlossenen endgültigen Löschung weiter.

## Schritte

1. Notieren Sie im Kontomenü den gesamten Speicheranspruch des Inhabers und die kontoweite Belegung. Die Übersicht zeigt nur den aktiven Workspace.
2. Wechseln Sie zum Ziel-Workspace und öffnen Sie **Workspace-Einstellungen → Obergrenzen**.
3. Notieren Sie die Belegung und **Gesamte Workspace-Speicherobergrenze**. Ein leeres Feld bedeutet, dass keine Workspace-eigene Grenze gilt.
4. Berechnen Sie den angezeigten Kontorest als `owner entitlement − usage across owned workspaces`.
5. Berechnen Sie bei gesetzter Grenze den Workspace-Rest als `cap bytes − workspace used bytes`. Je GB gelten 1.073.741.824 Bytes.
6. Vergleichen Sie den kleineren nicht negativen Rest mit den geplanten Bytes. Lassen Sie Reserve für parallele Uploads.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referenz für belegten und verfügbaren Workspace-Speicher: dosya-Aufteilung zeigt genutzte und freie Kapazität." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referenz für belegten und verfügbaren Workspace-Speicher: Die dosya-Aufteilung zeigt genutzte und freie Kapazität. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Grenzen

Auch eine Auslastung genau bis zur Obergrenze ist zulässig. Parallele Uploads können freie Kapazität verbrauchen, bevor Ihre Übertragung abgeschlossen ist. **Speicher pro Mitglied** kann trotz freier Workspace-Kapazität begrenzen. Maximale Dateigröße, Dateiendungsregeln sowie Rollen- und Zugangsdatenlimits gelten separat.

Die Werte sind gerundet und enthalten keine temporären Speicherfreigaben aus laufenden Schreibaktionen. Bei der Uploadprüfung werden die Workspace-Freigabe und die Summe der Inhaberfreigaben abgezogen. Deshalb kann der angezeigte Rest höher sein als die Kapazität, die beim Abschluss verfügbar ist. Der Server entscheidet beim Abschluss atomar anhand der gemessenen Bytes. Die Berechnung dient der Planung, reserviert aber keinen Speicher.

## Erwartetes Ergebnis

Sie erkennen die wahrscheinliche Konto- oder Workspace-Grenze und schätzen, ob geplante Bytes passen. Lassen Sie Reserve für unsichtbare Freigaben, parallele Schreibaktionen und andere Regeln.

## Fehlerbehebung

**Weniger frei als aus der Obergrenze berechnet.** Ein anderer eigener Workspace nutzt den gemeinsamen Kontoanspruch.

**Upload trotz freier Gesamtkapazität abgelehnt.** Prüfen Sie **Speicher pro Mitglied**, Dateigrößenregeln, Rollenlimits und den genauen Kontingentfehler.

**Werte ändern sich während der Rechnung.** Laden Sie beide Ansichten neu und rechnen Sie erneut. Ablesen reserviert keine Kapazität.

**Die Prüfung erlaubt weniger als angezeigt frei.** Eine laufende Aktion kann eine temporäre Speicherfreigabe für den Workspace oder Inhaber beanspruchen, die in den sichtbaren Nutzungswerten nicht auftaucht. Warten Sie auf den Abschluss und rechnen Sie erneut.

## Weitere Anleitungen

- [Speicherzuteilung prüfen](/workspaces/storage-allocation)
- [Speichernutzung verstehen](/uploading/storage-usage)

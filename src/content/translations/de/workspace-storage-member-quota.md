---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "de",
  "revision": 1,
  "title": "Mitglieder-Upload bei erreichtem Kontingent prüfen",
  "summary": "Klären Sie, warum ein Upload am Mitgliederkontingent scheitert. Vergleichen Sie Workspace und Konto. Entlasten Sie das Kontingent oder erhöhen Sie die Grenze vor dem nächsten Versuch.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts und apps/api/src/lib/files/purge.ts geprüft. Keinen Produktionsupload wiederholt.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "Workspace-Mitgliederspeicherkontingent",
    "Workspace-Speichersteuerung",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Speicher pro Mitglied** zählt die einem hochladenden Mitglied zugerechneten Bytes. Das Kontingent kann Uploads dieses Mitglieds trotz freier Workspace-Kapazität blockieren. Die Regel gilt unabhängig von der Workspace-Gesamtgrenze.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Vier Schritte: Workspace-weite Mitgliedsregel, sofortige Senkung aktiver Belegung durch Papierkorb, allgemeine Löschabrechnung und Wiederholung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Papierkorb senkt die aktive Belegung des hochladenden Mitglieds sofort. Workspace und Konto zählen Bytes bis zur endgültigen Löschung weiter. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Notieren Sie Dateigröße, aktiven Workspace, hochladendes Konto und den vollständigen Fehler.
- Zum Ändern der Einstellung benötigt die Rolle **Einstellungen aufrufen** und **Speicher pro Mitglied ändern**.
- Dateien im Papierkorb zählen nicht mehr zur aktiven Mitgliedersumme. Workspace und Konto zählen sie bis zur endgültigen Löschung weiter. Diese lässt sich nicht rückgängig machen.

## Schritte

1. Prüfen Sie, ob **You’ve reached your _N_ GB per-member storage limit** erscheint statt einer Workspace- oder Kontomeldung.
2. Öffnen Sie **Workspace-Einstellungen → Obergrenzen**. Lesen Sie **Speicher pro Mitglied** und **Gesamte Workspace-Speicherobergrenze**.
3. Vergleichen Sie die zugerechneten Bytes plus die neue Datei mit der Mitgliedergrenze: 1 GB = 1.073.741.824 Bytes.
4. Verschieben Sie entbehrliche Uploads dieses Mitglieds in den Papierkorb oder erhöhen Sie den zulässigen Grenzwert pro Mitglied.
5. Wiederholen Sie den Vorgang, nachdem Sie aktive Einträge oder die Grenze geändert haben. Leeren Sie den Papierkorb endgültig nur, wenn auch Workspace oder Konto Speicher freigeben müssen.
6. Versuchen Sie den fehlgeschlagenen Upload einzeln erneut und prüfen Sie, ob er innerhalb des übrigen Inhaberanspruchs abgeschlossen wird.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referenz zum Mitgliederkontingent: dosya-Speicheraufteilung mit belegter und verfügbarer Workspace-Kapazität." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Mitgliederkontingent: Die dosya-Aufteilung zeigt belegte und verfügbare Workspace-Kapazität. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zusammenspiel der Grenzen

Eine erhöhte Mitgliedergrenze darf den Speicheranspruch des Inhabers aus seinem Tarif nicht übersteigen und umgeht keine Workspace-Gesamtgrenze. Für Uploads gelten Prüfungen zu Zugangsdaten, Rolle, Datei, Mitglied, Workspace und Konto.

Die abschließende Reservierung gemessener Bytes ist atomar. Zwei parallele Schreibaktionen können nicht dieselbe übrige Workspace-Kapazität beanspruchen. Eine erfolgreiche Wiederholung erhöht die Belegung um gespeicherte Bytes.

## Erwartetes Ergebnis

Die Wiederholung gelingt, wenn die dem Mitglied zugerechneten aktiven Bytes plus die neue Datei unter der Mitgliedergrenze und den beiden weiteren Speichergrenzen liegen. Der Papierkorb kann die Mitgliedergrenze entlasten; Workspace- und Kontosummen sinken erst nach endgültiger Löschung.

## Fehlerbehebung

**Die Mitgliedermeldung bleibt.** Prüfen Sie, ob die gelöschten Dateien von diesem Mitglied hochgeladen wurden und nicht mehr aktiv sind. Dateien anderer Personen senken die zugerechnete Summe dieses Mitglieds nicht.

**Jetzt meldet die API eine Workspace- oder Kontogrenze.** Die Mitgliedergrenze ist gelöst. Elemente im Papierkorb zählen in Workspace- und Kontosummen weiter. Löschen Sie Entbehrliches endgültig oder erhöhen Sie die begrenzende Obergrenze.

**Nur ein Client scheitert.** Prüfen Sie das zugangsspezifische Dateigrößenlimit und die Rollennutzungslimits dieser Oberfläche.

## Weitere Anleitungen

- [Speicherzuteilung prüfen](/workspaces/storage-allocation)
- [Speichernutzung verstehen](/uploading/storage-usage)

---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "de",
  "revision": 1,
  "title": "Einen Cloud-Import abbrechen",
  "summary": "Stoppen Sie einen aktiven Cloud-Import. Beachten Sie gleichzeitigen Abschluss und welche kopierten Dateien und übersprungenen Elemente danach erhalten bleiben.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/durable-object.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "Cloud-Import abbrechen",
    "Cloud-Import verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
Ein Import lässt sich nur abbrechen, solange seine Karte **Import wird vorbereitet.** oder **Importierte Dateien:** zeigt. Der Abbruch stoppt die weitere Ermittlung und Übertragung. Bereits am Ziel angekommene Dateien und Ordner werden nicht zurückgenommen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="Ordnen Sie den aktiven Import dem Dienst und der E-Mail-Adresse des Quellkontos zu. Lesen Sie die Vorbereitungs- oder Übertragungszähler. Wählen Sie einmal Abbrechen und warten Sie auf die Antwort. Prüfen Sie den Workspace-Stamm und behalten Sie Dateien, die vor dem Abbruch fertig wurden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie den aktiven Import dem Dienst und der E-Mail-Adresse des Quellkontos zu. Lesen Sie die Vorbereitungs- oder Übertragungszähler. Wählen Sie einmal Abbrechen und warten Sie auf die Antwort. Prüfen Sie den Workspace-Stamm und behalten Sie Dateien, die vor dem Abbruch fertig wurden. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien** oder die passende Dienstseite. Ordnen Sie die aktive Karte dem Dienst und der E-Mail-Adresse des Quellkontos zu.
2. Lesen Sie zuerst Status und Zähler. Bei **Import wird vorbereitet.** ist die Gesamtzahl unbekannt. Bei **Importierte Dateien: X von Y** ist die Ermittlung abgeschlossen.
3. Wählen Sie einmal **Abbrechen** und warten Sie auf die Antwort, statt wiederholt zu drücken.
4. Achten Sie auf **Abgebrochener Import** mit **Von account@example.com**. Wird der Import während der Anfrage fertig, kann stattdessen dessen wirklicher Endstatus erscheinen.
5. Öffnen Sie nach **Abgebrochener Import** den Ziel-Workspace-Stammordner. Fertige Cloud-Importdateien bleiben bewusst erhalten.
6. Vergleichen Sie den Bestand mit dem Quellbaum vor einem neuen Import. Wählen Sie bereits angekommene Dateien nicht nochmals aus.

Der Server markiert übrige wartende Elemente und solche, die gerade verarbeitet werden, als übersprungen und bricht unfertige Multipart-Uploads ab. Fertige Dateidatensätze und ihre Speichernutzung bleiben erhalten. Ein erneuter Abbruch eines fertigen, gescheiterten oder abgebrochenen Auftrags wird mit **Job is already …** abgelehnt. Ein später Klick überschreibt keinen Endstatus.

## Erwartetes Ergebnis

Die aktive Karte verschwindet. Eine Abbruchmeldung nennt das Dienstkonto. Keine neuen Elemente werden weiter übertragen. Fertige Dateien bleiben in dosya. Entfernen Sie sie bei Bedarf über normales Löschen.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)

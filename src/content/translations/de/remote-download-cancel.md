---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "de",
  "revision": 2,
  "title": "Einen aktiven Download per URL abbrechen",
  "summary": "Brechen Sie einen eingereihten oder laufenden Download per URL ab. Beachten Sie gleichzeitigen Abschluss. Blenden Sie die Endzeile aus, ohne eine fertige Datei zu löschen.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/[id].ts, apps/api/src/lib/remote-download/durable-object.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Die Anleitung beschreibt keine unveröffentlichten Funktionen. Am 2026-12-18 für die tarifabhängigen Grenzen für Downloads per URL in apps/api/src/lib/remote-download/daily-cap.ts überarbeitet.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "Download per URL abbrechen",
    "Download per URL verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
Das X in der Downloadtabelle hat zwei Bedeutungen: Bei einer aktiven Zeile ist es **Download abbrechen**, bei einer fertigen, gescheiterten oder abgebrochenen **Aus Liste entfernen**. Es gibt keinen Bestätigungsdialog.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="Ordnen Sie die aktive Zeile anhand von Dateiname und Startzeit dem richtigen Workspace zu. Klicken Sie einmal auf das X zum Abbrechen. Prüfen Sie bei Abbruch, dass keine Teildatei angelegt wurde. Behalten oder löschen Sie eine bereits fertige Datei gesondert. Ausblenden entfernt nur den Verlauf." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie die aktive Zeile anhand von Dateiname und Startzeit dem richtigen Workspace zu. Klicken Sie einmal auf das X zum Abbrechen. Prüfen Sie bei Abbruch, dass keine Teildatei angelegt wurde. Behalten oder löschen Sie eine bereits fertige Datei gesondert. Ausblenden entfernt nur den Verlauf. <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Nutzen Sie das dosya-Konto, das den Download gestartet hat. Andere Workspace-Mitglieder erhalten **Only the person who started this download can remove it**, auch wenn sie den Workspace sehen können.

Eingereihte, laufende und abschließende Downloads sind aktiv. Der Abbruch wird bestmöglich bis zu einer festgelegten Abschlussgrenze versucht. Wenn der Abschluss zuerst erfolgt, bleibt die Zeile **Fertig** und die angelegte Datei erhalten.

## Schritte

1. Öffnen Sie **Integrationen → Direktdownload** im Workspace des gestarteten Downloads. Vergleichen Sie Dateinamen und Startzeit.
2. Prüfen Sie auf **Queued**, **Downloading** oder **Finalizing** und beim X auf den Hinweis **Download abbrechen**.
3. Klicken Sie einmal auf das X. Die Seite sendet sofort die Abbruchanfrage, ohne weitere Bestätigung.
4. Warten Sie, bis sich die Anzeige aktualisiert. Bei aktiven Downloads geschieht das alle drei Sekunden. Lesen Sie den Status, statt einen erfolgreichen Abbruch anzunehmen.
5. Prüfen Sie bei **Abgebrochen**, dass im gewählten Ordner keine Ergebnisdatei dieses Downloads angelegt wurde. Temporäre Downloadteile werden bereinigt.
6. Behalten oder löschen Sie bei **Fertig** die vollständige Datei separat. Nutzen Sie das X der Endzeile nur, um sie mit **Aus Liste entfernen** auszublenden.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu Abbruch eines aktiven Downloads per URL: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Abbruch eines aktiven Downloads per URL: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Setzt sich der Abbruch durch, stoppt die Übertragung, Teildaten werden entfernt und der Status lautet **Abgebrochen**. Setzt sich der Abschluss durch, bleibt **Fertig** mit vollständiger Datei. Das Ausblenden einer Endzeile entfernt nur den Verlauf. Dabei wird weder die fertige Datei gelöscht noch der verbrauchte Start in den rollierenden 24-Stunden-Zählern zurückgegeben.

Meldet das X **Der Download ließ sich nicht entfernen.**, laden Sie den Workspace neu und prüfen Sie, ob das startende Konto angemeldet ist. Klicken Sie nicht erneut, solange offen ist, ob Abbruch oder Abschluss zuerst greift.

## Weitere Anleitungen

- [Eine Datei per URL herunterladen](/integrations/remote-download)
- [Speichergrenzen verstehen](/uploading/storage-usage)

---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "de",
  "revision": 1,
  "title": "rclone-Wiederholungen und Zeitüberschreitungen beheben",
  "summary": "Ordnen Sie rclone-WebDAV-Fehler bei Anmeldung, Sperren, Anfragelimits und Zeitüberschreitungen ein. Begrenzen Sie Wiederholungen und prüfen Sie vor dem Neustart, was fertig sein könnte.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts, apps/help/src/content/articles/rclone-copy.md im Quellcode geprüft. Nur lokale Fehlerverträge geprüft. Keine Produktionswiederholung oder -übertragung erprobt.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone Wiederholung Zeitüberschreitung",
    "Fortgeschrittene rclone-Dateiabläufe",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Trennen Sie zuerst endgültige WebDAV-Ablehnungen von vorübergehenden Fehlern. Anmeldung, API-Schlüsselumfang, Berechtigungen, Pfad und Sperren müssen korrigiert werden. `429` und bestimmte Dienstfehler können eine verzögerte, begrenzte Wiederholung rechtfertigen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Vier Schritte: ausführlichen Fehler festhalten, endgültige Ablehnungen beheben, Retry-After beachten und das Ziel vor erneuter Ausführung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: ausführlichen Fehler festhalten, endgültige Ablehnungen beheben, Retry-After beachten und das Ziel vor erneuter Ausführung prüfen. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Führen Sie den fehlerhaften Befehl einmal mit `-vv --log-file /protected/path/rclone.log` erneut aus. Notieren Sie den ersten HTTP-Status und die Meldung, ohne Zugangsdaten offenzulegen.
2. Wiederholen Sie `401 Unauthorized`, `403`, `404 Resource not found` oder `423 Locked` nicht weiter. Korrigieren Sie zuerst den API-Schlüssel oder die E-Mail-Adresse, die Protokoll- oder Rollenberechtigung, den Pfad oder die dosya-Sperre.
3. Beachten Sie bei `429` `Retry-After`. Prüfen Sie, dass keine weitere geplante Instanz läuft. Senken Sie `--transfers` und `--checkers`, wenn parallele Anfragen die Grenze auslösten.
4. Nutzen Sie für Transportzeitüberschreitungen oder vorübergehende Serverfehler endliche Werte wie `--retries 3 --low-level-retries 3 --timeout 1m`. Behalten Sie Protokoll und abschließenden Rückgabecode.
5. Listen Sie das Ziel vor erneutem Schreiben auf. Ein WebDAV-Ersetzungsvorgang kann bereits eine neue Dateiversion erstellt haben, obwohl der Client keine Antwort erhalten hat.
6. Wiederholen Sie nur die kleinste gescheiterte Auswahl. Vergleichen Sie dann Namen, Größen und repräsentative Bytes. Ein später erfolgreiches Element allein belegt keinen fertigen Auftrag.

dosya antwortet mit `503` und `Retry-After: 5`, wenn eine WebDAV-Änderung das Wiederholungsbudget für ein belegtes Repository ausschöpft. `429` kann eine Anfrage-, Übertragungs- oder Egress-Richtlinie betreffen. Eine längere Client-Zeitgrenze behebt weder abgelaufene API-Schlüssel noch Sperren oder verbrauchtes Tageskontingent.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „rclone-Wiederholungen und Zeitüberschreitungen beheben“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „rclone-Wiederholungen und Zeitüberschreitungen beheben“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der korrigierte Durchlauf nutzt begrenzte Wiederholungen, beachtet Serverfristen und vermeidet eng getaktete parallele Wiederholungen. Er endet mit geprüften Zielinhalten. Wiederholen Sie endgültige Ablehnungen erst, wenn sich ihre Ursache geändert hat.

Auch nach einem erfolglosen Durchlauf können frühere Dateien oder Versionen gespeichert sein. Mehrdateiaktionen sind keine Transaktion. Behalten Sie Protokolle und prüfen Sie das Ziel vor einem erneuten Versuch, besonders nach einer PUT-Zeitüberschreitung.

## Weitere Anleitungen

- [Mit rclone kopieren](/integrations/rclone)
- [Mit rclone herunterladen](/integrations/rclone-download)

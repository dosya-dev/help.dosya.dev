---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Einen Cloud-Import vor der Übertragung abbrechen",
  "summary": "Verlassen Sie die Importauswahl vor dem Absenden. Verstehen Sie, welche Auswahl Abbrechen leert, und prüfen Sie, dass keine Dateiermittlung oder Übertragung begonnen hat.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts, apps/api/src/pages/api/cloud/imports/index.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Eng begrenzte Korrektur der Absendegrenze am 2026-10-22 anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts und apps/api/src/pages/api/cloud/imports/index.ts geprüft: Der Server legt den Auftrag vor der Erfolgsantwort an. Die Startmeldung erscheint erst nach Auflösung des Erstellungs-Promises. Fehlende Rückmeldung beweist nach dem Absenden keinen fehlenden Auftrag. Dienstbezogene Importschaltflächen auf den drei Dienstseiten ebenfalls geprüft. Das Prüfdatum der gesamten Anleitung bleibt unverändert.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "Cloud-Import vor Start abbrechen",
    "Cloud-Import Dienstauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Nutzen Sie diese Schritte nur für eine noch nicht abgesendete Auswahl in **Import aus …**. Vor **Importieren** bestehen Markierungen nur im Browser. Der Server kann den Auftrag schon vor Empfang von **Import gestartet** anlegen. Ein fehlender Hinweis allein beweist daher keinen fehlenden Auftrag.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Prüfen Sie, dass Sie noch keine Importanfrage abgesendet haben. Ein fehlender Starthinweis allein reicht dafür nicht. Schließen Sie die Auswahl über Abbrechen, ohne Importieren zu drücken. Prüfen Sie beim erneuten Öffnen Stammordner und 0 Markierungen. Für bereits gestartete Aufträge ist der aktive Abbruch nötig." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie, dass Sie noch keine Importanfrage abgesendet haben. Ein fehlender Starthinweis allein reicht dafür nicht. Schließen Sie die Auswahl über Abbrechen, ohne Importieren zu drücken. Prüfen Sie beim erneuten Öffnen Stammordner und null Markierungen. Für bereits gestartete Aufträge ist der aktive Abbruch nötig. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie zuerst, dass Sie **Importieren** für diese Auswahl noch nicht abgesendet haben und keine Startanfrage läuft. Eine verfügbare Schaltfläche oder fehlende Startmeldung beweist nicht, dass eine frühere Anfrage keinen Auftrag angelegt hat.
2. Notieren Sie benötigte Quellnamen. Schließen verwirft Pfadnavigation und Markierungen.
3. Wählen Sie unten **Abbrechen** oder schließen Sie den Dialog. Drücken Sie dabei nicht **Importieren**.
4. Öffnen Sie dieselbe Dienstauswahl erneut über deren Importschaltfläche. Prüfen Sie **Stammordner** und **`0 ausgewählt`**.
5. Prüfen Sie Dienstseite und Integrationen-Seitenleiste. Diese verworfene Auswahl darf dort keine laufende Ermittlung oder Übertragung anzeigen.
6. Haben Sie **Importieren** abgesendet, **Import gestartet** gesehen oder Zweifel an der Annahme, laden Sie die Dienstseite neu. Prüfen Sie aktive Aufträge und Ziel vor einem weiteren Versuch. Nutzen Sie für aktive Aufträge die Abbruchanleitung. Schließen des Dialogs bricht sie nicht ab.

Schließen einer ungesendeten Auswahl sendet keinen API-Aufruf an `/api/cloud/imports`. Es erzeugt weder Ordner, Dateien, Auftrag noch Speichergebühr. Nur der Entwurf geht unwiederbringlich verloren. Sie müssen die Quelle erneut durchsuchen und markieren. Das **Abbrechen** unten im Dialog unterscheidet sich vom **Abbrechen** einer Fortschrittskarte, das einen Serverauftrag stoppt.

## Erwartetes Ergebnis

Beim erneuten Öffnen erscheinen **Stammordner**, keine Markierungen und **`0 ausgewählt`**. Es gibt weder neue Fortschrittskarte noch Importabschlussmeldung. Das Dienstkonto bleibt verbunden. Abbrechen der Auswahl trennt OAuth nicht.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Dateien des Dienstes durchsuchen](/integrations/cloud-import-browse-provider)

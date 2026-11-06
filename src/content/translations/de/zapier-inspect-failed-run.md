---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "de",
  "revision": 1,
  "title": "Einen gescheiterten Zapier-Durchlauf prüfen",
  "summary": "Prüfen Sie eine gescheiterte Zapier-Aufgabe. Unterscheiden Sie dosya-Anmeldung, Zugriffsumfang, Anfragelimit und Eingabefehler. Sichern Sie Belege für eine sichere Wiederholung.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js, apps/zapier/test/middleware.test.js quellengeprüft. Zapier-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "gescheiterten Zapier-Durchlauf prüfen",
    "Zapier-Automation zuverlässig ausführen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
Ein dosya-Schritt gibt bei den meisten Fehlern API-Fehlertext und HTTP-Status zurück. Authentifizierungs-, Ordneranker- und Anfragelimitantworten werden in eigene Zapier-Fehler umgewandelt. Die Antwortklasse bestimmt daher die nächste Maßnahme.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="Vier Schritte: ersten gescheiterten dosya-Schritt öffnen, bereinigte Belege sichern, bei 401 neu verbinden und vor Wiederholung dosya auf vorhandene Ergebnisse prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: ersten gescheiterten dosya-Schritt öffnen, bereinigte Belege sichern, bei 401 neu verbinden und vor Wiederholung dosya auf vorhandene Ergebnisse prüfen. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den gescheiterten Durchlauf im Zapier-Verlauf. Wählen Sie den ersten gescheiterten dosya-Schritt, nicht einen deshalb übersprungenen Folgeschritt.
2. Notieren Sie Zap-Name, Durchlauf-ID, Schrittbezeichnung, Zeit, HTTP-Status und bereinigte dosya-Antwort. Kopieren Sie niemals `dos_…`-API-Schlüssel, Authorization-Header, Zugangscode oder Empfängergeheimnis.
3. Ordnen Sie `401` als Verbindungsfehler ein. Die Integration fordert dazu auf, die Verbindung über Zapier erneut herzustellen. Ersetzen Sie die Zugangsdaten durch einen gültigen API-Schlüssel mit Vollzugriff ohne Ordneranker.
4. Lesen Sie bei `403` die genaue Meldung. Ein Ordneranker führt zu **Create a key with no folder anchor and full scope, then reconnect.**. Reiner Lesezugriff oder reiner Uploadzugriff reicht auch für Webhook-Auslöser nicht aus.
5. Sichern Sie bei `429` den Wert `Retry-After`. dosya meldet eine Wartezeit in dieser Länge, ersatzweise 60 Sekunden, wenn kein brauchbarer Header vorliegt.
6. Beheben Sie bei anderen Statuswerten den genannten dosya-Fehler oder die Feldzuordnung, bevor Sie es erneut versuchen. Prüfen Sie nach einer Zeitüberschreitung, ob bereits Ergebnisse erstellt wurden: Manche Aktionen waren erfolgreich, bevor Zapier die Antwort verlor.

Die Zugangsdatenverarbeitung fügt den API-Schlüssel nur für die genaue dosya-API-Ursprungsadresse hinzu und folgt bei authentifizierten Anfragen keinen Weiterleitungen. Ein Fehler einer externen Datei-Quelle bleibt daher deren Fehler statt fälschlich erneutes Verbinden mit dosya zu verlangen.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referenz zur Prüfung eines gescheiterten Zapier-Durchlaufs: Übersichtsseite der dosya-Zapier-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Prüfung eines gescheiterten Zapier-Durchlaufs: Übersichtsseite der dosya-Zapier-Integration. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der gescheiterte Durchlauf ist einem Schritt, einer Anfrageklasse und nicht geheimen Belegen zugeordnet. Authentifizierungsfehler führen zum Neuverbinden, Anfragelimits zur angegebenen Wartezeit. Eingabe-/Berechtigungsfehler werden behoben, ungewisse Schreibaktionen vor Wiederholung geprüft.

## Weitere Anleitungen

- [dosya mit Zapier verbinden](/integrations/zapier)
- [Zapier-Fehler beheben](/troubleshooting/zapier)

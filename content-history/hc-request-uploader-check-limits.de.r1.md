---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage-Grenzen vor dem Hochladen prüfen",
  "summary": "Prüfen Sie Erweiterungen, Einzeldateigröße und Restplätze vor der Übertragung. Erkennen Sie Ablehnungen durch Speichergrenzen oder gleichzeitige Uploads.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Begrenzte Korrektur zum automatischen Upload am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten Tests öffentlicher Anfragen geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Frühere Bereitstellungsbilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden geprüften Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage und kein Upload ausgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "Dateianfrage-Grenzen vor Upload prüfen",
    "Dateien über eine Dateianfrage hochladen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
Die Seite zeigt nur die vom Anfragenden gesetzten Grenzen. Prüfen Sie **Accepts**, **Per file** und **Slots** vor der Auswahl. Workspace-Speicher kann auch passende Dateien ablehnen.

## Schritte

1. Öffnen Sie die vollständige Anfrage-URL. Bei **This request has expired**, **This request was closed** oder **No request at this link** erfragen Sie vor jeder Auswahl einen aktuellen Link.
2. Lesen Sie die Regeln: **Accepts** nennt erlaubte Erweiterungen, **Per file** die Obergrenze je Datei und **Slots** die Restplätze bis zur Anfragegrenze.
3. Vergleichen Sie Erweiterungen ohne Groß-/Kleinschreibung und mit führendem Punkt. Ohne Erweiterung wird bei Typbeschränkung abgelehnt; null Bytes werden immer abgelehnt.
4. Vergleichen Sie jede tatsächliche Dateigröße mit **Per file**, nicht die Summe kleinerer Dateien. Über 50 MiB nutzt dosya fortsetzbares Multipart mit 10-MiB-Teilen, weiter unter derselben Einzelgrenze.
5. Bleiben Sie innerhalb der Restplätze. Angenommene Ergänzungen zählen sofort zur vorläufigen lokalen Belegung und starten automatisch. Andere Personen können den letzten Serverplatz noch vor Ihrer Reservierung belegen.
6. Fügen Sie nur beabsichtigte Dateien hinzu und prüfen Sie jede Zeile. Es gibt keinen separaten Uploadknopf. Ablehnungen nennen ihren Grund. Server-Speicher, neu gesperrtes Ziel oder **This request has reached its file limit.** können auch eine passende Datei stoppen.

## Erwartetes Ergebnis

Nur Dateien innerhalb der sichtbaren Erweiterungs-, Größen- und Platzregeln gelangen in die Warteschlange. Spätere Serverablehnungen bleiben an den betroffenen Zeilen sichtbar.

**Die Seite zeigt den freien Workspace-Speicher des Anfragenden nicht. Es gibt daher keinen Speicherzähler zur Vorabprüfung durch hochladende Personen.**
**Die Anfrage kann zwischen lokaler Prüfung und Serverempfang schließen. Der Server prüft alle Zugriffsbedingungen erneut.**

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Dateianfragefehler beheben](/sharing/troubleshoot-file-request)

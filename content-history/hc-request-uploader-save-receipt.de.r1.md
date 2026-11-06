---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "de",
  "revision": 1,
  "title": "Empfangsbeleg einer Dateianfrage sichern",
  "summary": "Sichern Sie den sichtbaren Empfangsbeleg mit Namen, Gesamtbytes, lokaler Zeit und Anfragereferenz, bevor Browserwechsel oder verlorener Besucherverlauf die Ansicht entfernen.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Begrenzte Korrektur zum automatischen Upload am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten Tests öffentlicher Anfragen geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Frühere Bereitstellungsbilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden geprüften Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage und kein Upload ausgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "Dateianfrage-Empfangsbeleg speichern",
    "Dateien über eine Dateianfrage hochladen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
Nach mindestens einer erfolgreichen Datei zeigt dosya einen Empfangsbeleg auf der Seite, ohne Belegdatei herunterzuladen. Sichern Sie ihn vor Verlassen als unabhängigen Nachweis.

## Schritte

1. Lassen Sie den Tab bei aktivem Prozent-/Bytefortschritt offen. Angenommene Ergänzungen starten automatisch, ohne abschließenden Uploadknopf. Warten Sie auf Häkchen und Empfangseintrag jeder gewünschten Datei, dann prüfen Sie den Beleg. Verlassen kann unvollständige Übertragungen verlieren; der Browser kann warnen.
2. Alle gewünschten Dateien müssen unter **Earlier today** oder anderem Datum mit **Received** stehen. Gescheiterte, pausierte und abgelehnte Zeilen belegen keinen Empfang.
3. Lesen Sie den Empfangsbeleg unter der Liste. Er nennt empfangende Person, erfolgreiche Anzahl und Bytes, lokale Empfangszeit und die ersten 12 Zeichen des Anfragetokens als **reference**.
4. Vergleichen Sie Anzahl und Bytes mit den empfangenen Zeilen. Gemischte Durchgänge können Erfolge und Fehler nennen. Klären Sie jede Fehlerzeile vor der Belegsicherung.
5. Sichern Sie Beleg und Dateinamen per Screenshot oder Drucken in eine Datei im Browser. Geben Sie weder Anfragepasswort, E-Mail-Code noch vollständige private URL in Tickets weiter.
6. Nutzen Sie später denselben Browser oder die persönliche E-Mail-URL. Empfängeridentität funktioniert geräteübergreifend; anonymer Verlauf hängt vom Anfrage-Besucher-Cookie mit bis zu 30 Tagen ab.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Öffentliche Anfrage mit grünem Empfangsbeleg, empfangenen Bytes, lokaler Zeit und kurzer Anfragereferenz." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die geprüfte Aufnahme zeigt den passenden Empfangsbeleg, keine aktuellen Autostartaktionen und keinen Erfolg aller übrigen Zeilen. Sichern Sie für einen vollständigen Nachweis auch die Liste empfangener Dateinamen. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der gesicherte Nachweis zum Empfangsbeleg enthält angenommene Dateinamen, Gesamtbytes, Empfangszeit und kurze Anfragereferenz, ohne abgelehnte oder gescheiterte Dateien als empfangen auszugeben.

**Der Empfangsbeleg beruht auf Seitenzustand und serverseitiger Empfangsliste, nicht auf einer E-Mail oder herunterladbaren Bescheinigung.**
**Entfernen eines früheren Uploads löscht die Datei endgültig und gibt einen Anfrageplatz zurück.**

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Dateianfragefehler beheben](/sharing/troubleshoot-file-request)

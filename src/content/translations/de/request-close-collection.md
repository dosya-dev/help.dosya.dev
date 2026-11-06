---
{
  "articleId": "hc-request-close-collection",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage nach Empfang schließen",
  "summary": "Prüfen Sie empfangene und offene Einreichungen. Widerrufen Sie den Uploadlink. Testen Sie den Annahmestopp bei weiter verfügbaren empfangenen Dateien.",
  "category": "sharing",
  "articleSlug": "request-close-collection",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Web-Anfrageliste, Details, Widerruf, Empfängermitteilungen und öffentliche Upload-API am 2026-10-14 anhand lokaler Produktquellen und relevanter Tests geprüft. Widerruf meldet die öffentliche Anfrage als nicht mehr verfügbar und erhält vorhandene Dateien. Screenshot mit isolierten Anfragedaten.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-review-uploads"
  ],
  "keywords": [
    "Dateianfrage schließen",
    "Kunden-Uploads stoppen",
    "Dateianfragelink widerrufen",
    "Frist für Dateisammlung",
    "empfangene Dateien behalten"
  ],
  "sourceRevision": 2,
  "sourceHash": "93635d9a5a1a44ce60c3261be47b73368ddaf8bd5e23cc12847a1cc4bb79c46b"
}
---
Schließen Sie die Dateianfrage, wenn alles Nötige eingegangen ist oder die URL nichts mehr annehmen soll. Im aktuellen Web nutzen Sie dafür **Widerrufen**. Der Widerruf stoppt neue Uploads sofort und erhält bereits empfangene Dateien.

## Vor dem Start

1. Öffnen Sie **Freigaben** und **Dateianfragen**.
2. Prüfen Sie Workspace und genaue Anfrage. Ähnliche Titel können andere Ziele oder Empfänger haben.
3. Prüfen Sie Status, Dateianzahl und Gültigkeit in den Details.
4. Öffnen Sie bei E-Mail-Versand **Empfänger**. Vergleichen Sie **Hochgeladen** und **Ausstehend**. Fragen Sie nach noch nötigen Dateien.
5. Prüfen Sie Dateinamen, Größen, Personen und Empfangszeiten. Nutzen Sie bei Inhaltsprüfung eine unkritische Probe als Download oder Vorschau.
6. Prüfen Sie die Dateien im Zielordner. Widerruf verschiebt sie nicht.

Nutzen Sie **Bearbeiten** für eine weiterhin aktive Anfrage mit neuer Frist, neuem Passwort, neuer Nachricht oder geänderten Upload-Grenzen. **Widerrufen** schließt den öffentlichen Kanal.

## Anfrage schließen

1. Wählen Sie in den aktiven Details **Widerrufen**.
2. Warten Sie, bis die Details nach dem Neuladen **Widerrufen** anzeigen.
3. **Bearbeiten** und **Widerrufen** müssen fehlen. Berechtigte Mitglieder sehen die Dateien weiterhin.
4. Erfasste Empfänger werden über das Ende informiert. Kontaktieren Sie wichtige Personen direkt, wenn eine Zustellbestätigung nötig ist.
5. Öffnen Sie die alte URL privat. Sie muss den Widerruf melden und darf keine Upload-Aktionen zeigen.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp"><img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="dosya-Anfragedetails mit Status Widerrufen und weiter gelisteten empfangenen Dateien." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Verwaltungsansicht wechselt auf <strong>Widerrufen</strong>. Empfangene Dateien bleiben. Die alte öffentliche URL nimmt keine neuen Uploads an. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

dosya zeigt **Widerrufen**. Die öffentliche URL meldet Widerruf. Ihre Uploadversuche werden abgelehnt. Früher empfangene Dateien bleiben in Details und Zielordner.

## Grenzen und wichtige Details

- Die URL nimmt weder einzelne noch fortsetzbare Uploads an.
- Weder Entsperren mit dem Passwort noch persönliche Einladungs-URLs öffnen die Anfrage nach dem Widerruf erneut.
- Empfangene Dateien bleiben normale Workspace-Dateien mit Berechtigungs-, Sperr-, Aufbewahrungs- und Papierkorbregeln.
- Der Widerruf lässt sich im Web nicht rückgängig machen. Erstellen und senden Sie eine neue Anfrage, wenn Sie weitere Dateien sammeln möchten.
- Nach Ende der Frist ist die Anfrage geschlossen. In den Details steht **Widerrufen** dann nicht mehr zur Verfügung.

## Fehlerbehebung

**Widerrufen fehlt.** Prüfen Sie den Status. Widerrufene und abgelaufene Anfragen sind geschlossen. Bei einer aktiven Dateianfrage müssen Sie Ersteller sein oder die Berechtigung haben, Dateianfragen im Workspace zu verwalten.

**Ein Empfänger meldet, die alte Seite sei noch offen.** Bitten Sie ihn, die Seite neu zu laden und eine unkritische Datei probeweise hochzuladen. Nach einer Serverablehnung kann auch eine vor dem Widerruf geöffnete Seite keinen neuen Upload abschließen.

**Eine Datei kam nahe am Widerruf an.** Prüfen Sie Empfangszeit, Name und Größe. Zuvor abgeschlossene Uploads können erhalten bleiben. Unvollständige Uploads lassen sich danach nicht fortsetzen.

**Falsche Anfrage geschlossen.** Der Widerruf ist endgültig. Bewahren Sie empfangene Dateien auf. Erstellen Sie eine Ersatzanfrage mit dem richtigen Ziel und den passenden Regeln. Senden Sie die neue URL nur an vorgesehene Empfänger.

**Empfangene Dateien fehlen.** Prüfen Sie Workspace und Anfrage, entfernen Sie Suchfilter und prüfen Sie den Zielordner. Wenden Sie sich mit Anfrage-ID und unkritischen Zeitangaben an den privaten Support, falls Dateizähler und Ordnerliste abweichen.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage ändern oder schließen](/sharing/manage-file-request)
- [Eingereichte Dateien prüfen](/sharing/request-review-uploads)

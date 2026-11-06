---
{
  "articleId": "hc-request-failed-submission",
  "locale": "de",
  "revision": 1,
  "title": "Fehler einer Dateianfrage-Einreichung klären",
  "summary": "Prüfen Sie abgelehnte oder unterbrochene Uploads anhand genauer Meldungen. Wiederholen Sie sicher, ohne bereits empfangene Dateien erneut zu senden.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts und apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts geprüft. Produktionsverhalten nicht erprobt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Einreichung gescheitert",
    "Dateianfragen verwalten",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Ein gescheitertes Element hat die aktive Uploadliste des Anfragenden nicht erreicht. Prüfen Sie seine Meldung, erhalten Sie fertige Elemente und wiederholen Sie nur gescheiterte oder abgebrochene. Aktive öffentliche Anfragen brauchen kein dosya-Konto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Helles und dunkles Schema: Uploadfehler lesen, Ursache beheben, ein Element erneut versuchen und Empfangsbeleg prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beginnen Sie mit der genauen Dateimeldung. Beheben Sie Regeln, Zugriff, Speicher oder Verbindung, ohne erfolgreiche Einreichungen zu duplizieren. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lassen Sie die Uploadseite offen. Notieren Sie Name, Bytegröße und vollständigen Fehler der betroffenen Datei.
2. Lassen Sie fertige Elemente unverändert. Frühere Erfolge bleiben. Die ganze Auswahl erneut zu senden kann eine zweite Workspace-Datei mit angepasstem Kollisionsnamen erzeugen.
3. Beheben Sie die unten genannte Ursache. Muss der Inhaber Regeln ändern, bitten Sie vor neuem Versuch um Änderung der aktiven Anfrage.
4. Wählen Sie **Retry** an der gescheiterten Zeile. Große Multipart-Versuche setzen dieselbe aktive Sitzung fort und senden nur fehlende Teile.
5. Verwerfen Sie unnötige festhängende Elemente mit **Discard**. dosya bricht die unvollständige Multipart-Sitzung ab und gibt den reservierten Platz frei. Andere fertige Dateien bleiben.
6. Warten Sie auf den Empfangsbeleg: Er bestätigt empfangene Dateien und nennt Gesamtbytes, Zeit und Referenz. Senden Sie die Referenz nötigenfalls zum Abgleich.

## Genaue Ablehnung lesen

Der Browser prüft vor der Übertragung mehrere Regeln:

- **This file has no extension, so its type cannot be checked**: Die Anfrage erlaubt nur gelistete Erweiterungen; dem Element fehlt eine.
- **.ext is not accepted here - send ...**: Die Erweiterung liegt außerhalb von **Erlaubte Dateiendungen**.
- **This file is empty**: Die Datei hat null Bytes.
- **This file is over the X limit for this request**: Die lokale Größe überschreitet **Max. Dateigröße (MB)**.
- **There is no slot left on this request**: Die eingestellte maximale Dateianzahl ist erreicht.

Der Server prüft die empfangenen Daten erneut. Möglich sind **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** oder **This request has reached its file limit.**. Maßgeblich sind die tatsächlich empfangenen Bytes. Bei einem direkten Upload über 50 MiB ohne Aufteilung erscheint **File exceeds the 50 MB limit for a single upload; use the multipart flow**.

Über 50 MiB nutzt dosya Multipart mit 10-MiB-Teilen. Bis zu drei Dateien und je Multipart-Datei bis zu drei Teile laufen parallel. Abschluss verlangt alle erwarteten Teile. **Only X of Y parts uploaded. Upload remaining parts before completing.** bedeutet, dass die Sitzung fortsetzbar bleibt.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Inhaber-Empfängerbereich zur Prüfung, ob die betroffene persönliche Adresse nach gescheiterter Einreichung ausstehend bleibt." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Inhaber kann den Empfangsbeleg mit diesem Statusbereich vergleichen. Eine gescheiterte Übertragung setzt ausstehende Empfänger nicht auf **Hochgeladen**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler bei Zugriff, Speicher und Verbindung

**This request has expired** oder **This file request has expired** bedeutet, dass die Frist abgelaufen ist. Nur der Inhaber kann sie verlängern oder eine neue Anfrage erstellen. **This request was closed** und **This file request has been revoked** bedeuten Widerruf durch den Inhaber. Empfangene Dateien bleiben in beiden Fällen im Workspace.

**No request at this link** oder **Request not found** bedeutet ungültiges oder gelöschtes Token. Bitten Sie um einen neuen Link, statt die URL zu ändern. **Could not reach dosya.dev** ist ein Netzfehler beim Laden.

Endet die Passwortfreigabe während der Übertragung, pausiert die Seite offene Arbeit und zeigt **Your access timed out**. Geben Sie zum Fortsetzen das aktuelle Passwort ein; fertige Dateien bleiben. Nach falschen Versuchen folgt **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Warten Sie die volle Frist oder erfragen Sie das richtige Passwort.

**This upload request can no longer accept files.** weist auf eine nachträglich eingerichtete vollständige Sperre des Ziels hin. Bei Workspace-Speicherfehlern muss der Inhaber Speicher freigeben oder die Kapazität anpassen. Browserwechsel oder wiederholte Versuche beheben beides nicht.

**The connection dropped. Nothing was saved.** gilt für diesen Versuch. Versuchen Sie nach stabiler Verbindung erneut. Bei **Upload session is no longer active - start the upload again** ist Fortsetzen unmöglich; wählen Sie die Datei für eine neue Sitzung erneut. **Failed to finalize upload in storage** und **Failed to record file** erfordern nach Diensterholung einen neuen Versuch.

## Plattformen und Regeln

Die öffentliche Browserseite funktioniert auf Desktop und Telefon. Mit Zeigegerät gibt es **Browse files** und **Choose a folder**, auf Touchgeräten **Photo library**, **Take a photo** und **Browse files**. Der Inhaber ändert Grenzen und Ziel im Web. Desktop und Mobile bieten keine Zieländerung.

Für einen Uploadzugriff braucht es weder eine eigene Empfängerrolle noch einen bezahlten Tarif. Für den Workspace-Inhaber gelten Speicher, Gültigkeit, Passwort, Erweiterungen, Bytegröße, Dateianzahl und Zielsperren. Ablehnung oder Abbruch gibt den reservierten Anfrageplatz frei; ein fertiger Upload belegt einen.

## Erwartetes Ergebnis

Nur das gescheiterte Element wird wiederholt. Fortschritt und Empfangsbeleg bestätigen Abschluss, angenommene Bytes und Zeit. Der Inhaber sieht die neue aktive Datei einmal. Frühere Erfolge bleiben gleich.

## Fehlerbehebung

**Retry wiederholt Erweiterungs- oder Größenfehler.** Die Datei verletzt weiter die Regeln. Wählen Sie eine erlaubte Datei oder bitten Sie um Änderung von **Erlaubte Dateiendungen** oder **Max. Dateigröße (MB)**. Umbenennen einer Erweiterung ändert keinen Inhalt.

**Alle Plätze sind voll.** Der Inhaber muss **Max. Dateien** erhöhen, einen passenden früheren Upload über einen befugten Weg entfernen oder eine neue Dateianfrage erstellen. Wiederholen umgeht die atomare Platzgrenze nicht.

**Die Datei fehlt nach Empfangsbeleg.** Nennen Sie Referenz, Dateiname, Bytes und Zeit. Der Inhaber soll aktuelles Ziel, Sichtbarkeit und Papierkorb prüfen, bevor er sofort einen erneuten Upload verlangt.

**Abgebrochenes Element ist wieder bereit.** Abbruch stellt die Datei für einen neuen Versuch bereit. Verwerfen Sie die unvollständige Sitzung mit **Discard** oder entfernen Sie das Element, falls die Oberfläche dies anbietet.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

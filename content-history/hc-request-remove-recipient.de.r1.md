---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "de",
  "revision": 1,
  "title": "Empfänger einer Dateianfrage entfernen",
  "summary": "Entfernen Sie einen Anfrageempfänger. Verstehen Sie den verbleibenden öffentlichen Linkzugriff und erhalten Sie bereits hochgeladene Dateien.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts und apps/api/src/lib/repo/repo-d1/requests.ts geprüft. Produktionsverhalten nicht erprobt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Empfänger entfernen",
    "Dateianfragen verwalten",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
Wenn Sie eine E-Mail-Adresse entfernen, wird der Empfängereintrag gelöscht und das persönliche Identitätstoken ungültig. Die Anfrage wird dadurch weder geschlossen noch werden fertige Uploads gelöscht oder die öffentliche Basis-URL privat.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Empfänger entfernen: Adresse prüfen, Linkfolgen verstehen, Zeile löschen und erhaltene Dateien prüfen. Helles und dunkles Schema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie vor Empfängerentfernung die Zugriffsfolgen, besonders bei weiter offenen anonymen Uploads. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Reicht Entfernen aus?

Entfernen Sie einen Empfänger, wenn die Adresse aus der Einladungsübersicht oder ihre Tokenzuordnung entfallen soll. Die alte Einladung enthält weiterhin die öffentliche Basis-URL und öffnet die aktive Anfrage. Ohne bekanntes Empfängertoken sind anonyme Uploads nach Passwort- und Dateiregeln möglich.

Widerrufen Sie die Anfrage, um jede weitere Einreichung zu stoppen. Setzen oder ändern Sie das gemeinsame Passwort, wenn die Anfrage für andere offen bleiben soll. Eine Zeile zu entfernen sperrt nicht jeden anderswo kopierten öffentlichen Link.

Im Web, auf dem Desktop und auf dem Mobilgerät können Sie Empfänger entfernen. Mobil erscheint **Empfänger entfernen?** mit einem Hinweis auf erhaltene Dateien. Im Web und auf dem Desktop wird ohne diesen Dialog das Papierkorbsymbol verwendet. Prüfen Sie zuerst die genaue E-Mail-Adresse.

## Schritte

1. Öffnen Sie die Anfrage und **Empfänger**.
2. Prüfen Sie die vollständige E-Mail-Adresse und den Status (**Ausstehend** oder **Hochgeladen**). Ermitteln Sie bei Uploads vor dem Entfernen die Dateien.
3. Prüfen Sie, ob weitere Einreichungen möglich bleiben sollen. Widerrufen Sie die Anfrage, wenn niemand mehr Dateien hinzufügen soll.
4. Wählen und bestätigen Sie auf dem Mobilgerät **Empfänger entfernen?**. Nutzen Sie im Web oder auf dem Desktop das Papierkorbsymbol neben der Adresse. Die Wirkung tritt sofort ein.
5. Laden Sie die Seite neu. Die Adresse darf nicht mehr aufgeführt sein.
6. Prüfen Sie erhaltene Dateien unter **Uploads**. Dieser Endpunkt löscht sie nicht.
7. Testen Sie nötigenfalls die alte persönliche Einladung privat. Die Empfängeridentität darf nicht mehr aufgelöst werden; die Basisanfrage kann weiter geöffnet werden.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Empfängerliste mit E-Mail, Status Ausstehend/Hochgeladen und Löschaktion je Zeile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Adresse und Status gegen falsches Entfernen. Das Web verlangt keine gesonderte Bestätigung. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen und endgültige Folgen

Sie benötigen entweder **Alle Freigabelinks ansehen** oder, für eine von Ihnen erstellte Anfrage, **Eigene Freigabelinks ansehen**. In beiden Fällen muss die Anfrage im zugänglichen Ordnerumfang liegen. Inhaber und Admins verwalten meist alle Anfragen, Mitglieder eigene und Betrachter keine. Die Löschroute hat keine eigene Tarifgrenze.

Das Entfernen der Zeile lässt sich nicht rückgängig machen. Wenn Sie dieselbe Adresse erneut hinzufügen, entsteht eine neue Zeile mit einem neuen Token. Altes Token, Sendezeit und Uploadstatus werden nicht wiederhergestellt. dosya informiert die entfernte Adresse nicht.

Angenommene Dateien bleiben im Workspace-Speicher und im Uploadregister. Das Entfernen eines Empfängers löscht Dateien nicht und zieht sie auch nicht zurück. Titel, Nachricht, Ziel, Gültigkeit, Passwort, Erweiterungen, Maximalgröße und Restplätze bleiben gleich.

## Erwartetes Ergebnis

Die Adresse wird aus der Empfängerliste entfernt. Das alte Token liefert keine geprüfte Empfängeridentität mehr. Frühere Uploads bleiben im Workspace. Erlaubte Einreichungen sind bis zum Ende der Frist oder bis zum Widerruf weiterhin möglich.

## Fehlerbehebung

**Die Person öffnet den Link weiterhin.** Bei einer aktiven öffentlichen Anfrage ist das normal. Widerrufen Sie die Anfrage, um weitere Uploads für alle zu stoppen, oder setzen Sie ein Passwort, wenn nur gewünschte Personen Zugriff haben sollen.

**Die Zeile kehrt zurück oder „Entfernen“ fehlt.** Laden Sie die Seite neu und prüfen Sie den Workspace. Sie benötigen die Berechtigung für eigene oder alle Freigaben sowie Zugriff auf den Ordnerumfang der Anfrage.

**Falsche Adresse entfernt.** Fügen Sie die E-Mail-Adresse erneut hinzu. Sie erhält eine neue persönliche URL und einen neuen Status. Das entfernte Token lässt sich nicht wiederherstellen.

**Dateien scheinen zu fehlen.** Empfängerentfernung löscht nichts. Prüfen Sie **Uploads**, den ursprünglichen Zielordner, Ausblenden und Papierkorb. Gesondert gelöschte Dateien können dort liegen. Die Empfängeraktion verschiebt nichts dorthin.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

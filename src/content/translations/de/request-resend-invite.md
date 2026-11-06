---
{
  "articleId": "hc-request-resend-invite",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage-Einladung erneut senden",
  "summary": "Senden Sie einzelne oder alle ausstehenden Dateianfrage-Einladungen erneut. Prüfen Sie Sendezeiten und verstehen Sie die Folgen einer Erinnerung für jeden Empfänger.",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts und apps/api/src/pages/api/file-requests/[id]/recipients.ts geprüft. Produktionsverhalten nicht erprobt. Zeitstempel und Ausnahmen am 2026-10-22 anhand von apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts und apps/api/src/lib/email/send.retry.unit.test.ts geprüft. Unterdrückte oder mit behandeltem Fehler beendete Sendungen können vor dem Eintrag in sent_at zurückkehren. Der Eintrag belegt weder Annahme durch den E-Mail-Anbieter noch Postfachzustellung.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Einladung erneut senden",
    "Dateianfragen verwalten",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
Erinnern Sie erfasste Empfänger, die noch nichts hochgeladen oder die erste Einladung verloren haben oder sie erneut brauchen. dosya nutzt dieselbe persönliche Anfrage-URL. Weder entsteht ein weiterer Empfänger noch werden Zugriff, Frist oder Upload-Regeln zurückgesetzt oder geändert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="Helles und dunkles Schema: ausstehenden Empfänger finden, Einladung erneut senden und Sendezeit prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erinnern Sie über die vorhandene Empfängerzeile und laden Sie den Status neu. Verlassen Sie sich nicht darauf, dass das Postfach die Nachricht angenommen hat. <a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriff und unterstützte Clients

Web, Desktop und Mobile bieten Empfängerverwaltung. Wählen Sie im Web **Empfänger** an der Anfragezeile. Native Clients zeigen die Liste in den Details. Die Zeile bleibt **Ausstehend** bis zum ersten über das persönliche Token geprüften Upload. Die erste angenommene Datei setzt **Hochgeladen**.

Sie benötigen **Alle Freigabelinks ansehen** oder, für eine von Ihnen erstellte Anfrage, **Eigene Freigabelinks ansehen**. In beiden Fällen muss die Anfrage im zugänglichen Ordnerumfang liegen. Inhaber und Admins verwalten meist alle, Mitglieder eigene Anfragen und Betrachter keine. Die API verlangt für erneutes Senden keinen gesonderten bezahlten Tarif.

## Schritte

1. Öffnen Sie **Dateianfragen**, wählen Sie die Anfrage und **Empfänger**.
2. Prüfen Sie, ob die Anfrage aktiv ist. Senden Sie nicht bei beendeter Gültigkeit oder Widerruf erneut.
3. Prüfen Sie die vollständige E-Mail-Adresse. Im Web erscheinen **Gesendet ...** oder **Nicht gesendet** sowie **Ausstehend** oder **Hochgeladen**.
4. Wählen Sie **Erneut senden** für eine Adresse ohne Upload. Nutzen Sie **Alle erneut senden** für alle ausstehenden Adressen oder nativ **Alle erneut senden (n)**.
5. Warten Sie und laden Sie die Liste neu. Mobile zeigt Teilerfolge mit **An X/Y erneut gesendet**. Das Web kann pauschal **Invites resent** melden. Prüfen Sie bei wichtigen Zustellungen jede Sendezeit.
6. Bitten Sie den Empfänger, die Erinnerung zu suchen und den persönlichen Link zu öffnen. Weder Annahme durch den E-Mail-Anbieter noch erfasste Sendezeit garantieren Zustellung ohne Spam oder Filter.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Empfängerverwaltung mit ausstehenden und hochgeladenen Zuständen, Sendezeiten und Aktion zum erneuten Senden." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Adressstatus unterscheidet Erinnerungsversuch und tatsächlichen Upload. Nur ein geprüfter Upload ändert **Ausstehend** zu **Hochgeladen**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Inhalt der Erinnerung

Die Erinnerung enthält Anfragetitel, anfragende Person, Gültigkeit, Workspace-Branding und vorhandene persönliche Upload-URL. Die optionale Anfragenachricht fehlt in der E-Mail; die öffentliche Seite zeigt beim Öffnen die aktuelle Nachricht. Es entsteht kein neues Token. Nach Rückkehr des E-Mail-Helfers aktualisiert ein erfolgreicher Handler **sent_at**, auch bei unterdrückten Adressen und behandelten E-Mail-Anbieter- oder Netzfehlern. Weder Zeitstempel noch Antwort belegen Annahme durch den E-Mail-Anbieter oder Zustellung im Postfach.

Aktuelles Passwort, Ziel, erlaubte Erweiterungen, Einzeldateigröße, Restplätze und Gültigkeit gelten weiter. Nach Änderungen seit der ersten Einladung setzt die öffentliche Seite die aktuellen Werte durch. Erinnerungen öffnen weder abgelaufene noch widerrufene Anfragen erneut.

Erneutes Senden löscht keine Dateien und entfernt keinen ersten Uploadstatus. Bei **Hochgeladen** entfällt die Einzelaktion. Die Sammelaktion wählt Zeilen mit leerem **uploaded_at**.

## Erwartetes Ergebnis

Jede erfolgreiche Erinnerung nutzt die ursprüngliche persönliche Adresse, erfasst eine neue Sendezeit und erhält Anfrageregeln und Dateien. Der Empfänger bleibt **Ausstehend**, bis dosya den ersten geprüften Upload annimmt.

## Fehlerbehebung

**„Request not found or revoked“ erscheint.** Prüfen Sie, ob die Anfrage noch besteht und offen ist. Erstellen Sie nach beabsichtigtem Widerruf eine neue Anfrage.

**Die API meldet „Recipient not found“.** Laden Sie die Liste neu. Vielleicht wurde die Zeile entfernt. Erneutes Hinzufügen der E-Mail-Adresse erstellt einen neuen Empfänger mit neuem persönlichen Token.

**Erneutes Senden meldet „Failed to send email“.** Der Handler hat eine normale Ausnahme erhalten; das belegt keine Ablehnung durch den E-Mail-Anbieter. Prüfen Sie Adresse und Sendezeit vor späterem Versuch oder Linkzustellung über einen genehmigten Kanal. Eine unveränderte Zeit ist kein Zustellbeleg.

**Die Nachricht kommt nie an.** Lassen Sie Spam, Quarantäne und Organisationsfilter prüfen. Der kopierte Basislink kann anonyme Einreichungen erlauben, sofern die aktiven Regeln dies zulassen.

**Die Aktion fehlt.** Bei Hochgeladen entfällt die Einzelaktion. Prüfen Sie bei Ausstehend Ihre Berechtigung Eigene Freigabelinks ansehen für eigene oder Alle Freigabelinks ansehen für alle Anfragen sowie den Ordnerumfang.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

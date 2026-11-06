---
{
  "articleId": "hc-share-change-password",
  "locale": "de",
  "revision": 1,
  "title": "Passwort eines Freigabelinks ändern",
  "summary": "Widerrufen und ersetzen Sie im Web einen passwortgeschützten Link, damit der Zugriff sofort endet. Prüfen Sie, wie eine API-Passwortänderung bei gleicher URL bereits berechtigte Empfänger betrifft.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts, apps/api/src/pages/api/share/[token]/unlock.ts geprüft. Bestätigt: Web erstellt und widerruft ohne direkten Editor; Widerruf sofort und endgültig; API-PATCH behält URL; Passwortänderung setzt Entsperrfehlersperre zurück; Entsperrfreigaben bleiben 30 Minuten tokengebunden; Empfängerbestätigung ist unabhängig; Passwortpflicht und vollständige Sperre verhindern Passwortentfernung. Erstellungsdialog-Aufnahme weiterhin zutreffend. Begrenzte Korrektur am 2026-10-23 anhand von apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts, src/components/share/ShareShell.astro: aktuelle Bündelfelder und ZIP-Verhalten abgeglichen. Allgemeine Download-Regeln präzisiert, ohne ignorierte Bündelfelder oder allgemeine Bildvarianten zu versprechen. Prüfdatum und Aufnahmeumfang beibehalten. Keine Freigabeaktion in Produktion ausgeführt.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "Freigabelink-Passwort ändern",
    "Passwort einer Dateifreigabe ersetzen",
    "Link mit Passwortsperre ersetzen",
    "alte Freigabe-URL widerrufen",
    "bestehender Zugriff auf Freigabelink",
    "dosya-Linkpasswort"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
Die aktuelle dosya-Web-App bietet keinen Editor für bestehende Linkpasswörter. Widerrufen Sie im Web die alte URL und erstellen Sie einen Ersatzlink. Damit endet der Zugriff über das alte Token sofort und bisherige Empfänger sind klar getrennt.

Die API kann das Passwort bei gleicher aktiver URL ändern. Dabei können Empfänger mit bestehender Entsperrfreigabe bis zum Ende dieser 30-Minuten-Freigabe berechtigt bleiben. Wählen Sie den Weg passend zum Änderungsgrund.

## Schritte

### Passenden Wechselweg wählen

- Nutzen Sie **Widerruf und Ersatz** nach versehentlicher Offenlegung, wenn Empfänger entfernt werden müssen oder der Zugriff über die alte URL sofort enden soll.
- Nutzen Sie **API-Änderung am bestehenden Link** nur, wenn dieselbe URL wichtig ist und eine möglicherweise noch bis zu 30 Minuten gültige Browserfreigabe vertretbar ist.
- Keine der Methoden kann bereits heruntergeladene, exportierte oder aufgenommene Kopien zurückholen.

### Vor Ersatz im Web

- Prüfen Sie in den Linkdetails Zielname, URL, Status, **Zugriff**, **Passwort**, Gültigkeit und Download-Regel.
- Informieren Sie aktive Empfänger, dass die alte URL nach bestätigtem Widerruf nicht mehr funktioniert.
- Wählen Sie mindestens acht Zeichen und ein anderes Passwort als zuvor sowie als für Ihr dosya-Konto.
- Notieren Sie die nötigen Empfänger, Gültigkeit, reine Ansicht, Metadatenentfernung, Download-Obergrenze und den Titel für den Ersatz.
- Planen Sie nach Möglichkeit getrennte Kanäle für die neue URL und das Passwort.

### Alte URL widerrufen

1. Rufen Sie **Freigabe → Von mir** auf und öffnen Sie die richtige Zeile.
2. Öffnen Sie die Details und prüfen Sie **Passwort: Ja**.
3. Wählen Sie **Widerrufen** oder **Link widerrufen**.
4. Lesen Sie die Bestätigung: Jeder mit dieser URL verliert sofort den Zugriff; das Zugriffsprotokoll bleibt erhalten und der Widerruf ist endgültig.
5. Wählen Sie unter **Diesen Link widerrufen?** die Aktion **Link widerrufen**. Auch dieser Dialog nennt das sofortige Zugriffsende ohne Rücknahme.
6. Öffnen Sie die alte URL privat. Sie muss **Link revoked** anzeigen.

Durch den Widerruf wird das Token auch in Browsern ungültig, die den Link zuvor entsperrt haben. Alte Passwortfreigaben reaktivieren keinen widerrufenen Link. Vor der Auslieferung von Inhalten oder einem Download wird der Linkzustand erneut geprüft.

### Ersatzlink mit Passwort erstellen

1. Suchen Sie unter **Dateien** dieselbe Datei, denselben Ordner oder das gewählte Bündel.
2. Öffnen Sie die Freigabe und wählen Sie **Per E-Mail** für benannte Empfänger oder **Per Link** für jede Person mit URL.
3. Legen Sie die Gültigkeit fest und öffnen Sie **Weitere Einstellungen**.
4. Tragen Sie unter **Link-Passwort (optional)** das neue Passwort ein. Der Platzhalter lautet **Mind. 8 Zeichen**.
5. Richten Sie **Nur ansehen**, **Fotometadaten entfernen.**, **Download-Obergrenze (optional)**, **Titel (optional)** und die Empfängerliste nach Bedarf erneut ein.
6. Wählen Sie **Link erstellen** oder **Senden**.
7. Testen Sie die neue URL in einem neuen privaten Fenster. Beim alten Passwort muss **Incorrect password** erscheinen; mit dem neuen Passwort muss sich der Inhalt entsperren lassen.
8. Senden Sie die neue URL und das Passwort an die gewünschten Empfänger. Ersetzen Sie die widerrufene Adresse in Nachrichten, Dokumenten und Automatisierungen.

Der aktuelle Erstellungsendpunkt für Bündel übernimmt Passwort, Gültigkeit, Empfänger, Titel und Nachricht. Einstellungen für reine Ansicht, Metadatenentfernung und Download-Obergrenze aus dem Dialog ignoriert er. Richten Sie nötige Einstellungen für reine Ansicht oder Download-Obergrenze mobil ein und prüfen Sie sie vor dem Versand. Verlassen Sie sich dafür nicht auf die Einstellungen im Erstellungsdialog.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="dosya-Teilen-Dialog mit offenen weiteren Einstellungen, neuem Passwort und bereiter Aktion Link erstellen." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Tragen Sie das neue Geheimnis unter <strong>Weitere Einstellungen</strong> vor <strong>Link erstellen</strong> ein. Im Web entsteht so eine neue URL. <a href="/screenshots/share-password-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Bisheriger Empfängerzugriff nach Ersatz

Der Widerruf macht die alte URL sofort unbrauchbar, auch wenn noch ein altes Passwort-Cookie vorliegt. Der Ersatz hat ein anderes Token; bisherige Empfänger- und Passwortfreigaben gelten dafür nicht. Bei einem beschränkten Ersatzlink müssen benannte Empfänger zuerst die eingeladene Adresse und, wenn beide Prüfungen aktiv sind, danach das neue Passwort bestätigen.

Das neue Passwort ändert keine Workspace-Berechtigungen. Es regelt nur Zugriff über den neuen öffentlichen Link. Eine bereits lokal gespeicherte Kopie bleibt beim Empfänger.

## Passwort über die API am bestehenden Link ändern

`PATCH /api/shares/:id` setzt ein neues Passwort bei gleichem Token und gleicher URL. Der Aufrufer muss den Link verwalten dürfen: ein Mitglied mit `view_all_shares` oder der Ersteller mit `view_own_shares` in seiner Rolle.

Eine Änderung am bestehenden Link:

- speichert das neue Passwort gehasht und nicht im Klartext;
- setzt den Zähler für Entsperrfehler und die vorübergehende Linksperre zurück;
- verlangt bei einem nicht leeren Passwort mindestens acht Zeichen;
- lässt URL, Downloadanzahl, Empfänger und nicht geänderte Regeln unverändert;
- verlangt bei neuen Entsperrversuchen das neue Passwort;
- widerruft bestehende Entsperr-Cookies nicht: Die signierte Freigabe ist an das Linktoken gebunden, nicht an den Passwort-Hash.

Passwortfreigaben gelten 30 Minuten. Ein kurz vor direkter Passwortänderung entsperrter Browser kann bis zum Ende seiner bestehenden Freigabe weiter zugreifen. Widerrufen und ersetzen Sie, wenn das nicht vertretbar ist.

## Workspace- und Sperrregeln

- Der Workspace kann für jeden Freigabelink ein Passwort verlangen. Beim Entfernen erscheint dann `share_password_required`.
- Ein vollständig gesperrter Link benötigt weiterhin ein Passwort. Wird das Passwort geleert, erscheint `share_lock_mode_needs_password`, außer dieselbe Änderung wechselt zuerst den Sperrmodus.
- Ein widerrufener Link meldet **This link has been revoked and can no longer be changed**. Erstellen Sie einen anderen Link.
- Falsche Passwörter werden begrenzt: fünf Versuche je Token und IP innerhalb von 15 Minuten, zusätzlich wird der Link nach aufeinanderfolgenden Fehlern vorübergehend gesperrt.
- Die Bestätigung per E-Mail bleibt unabhängig. Eine Passwortänderung fügt keine Adressen hinzu und entfernt auch keine.

## Erwartetes Ergebnis

Prüfen Sie bei Web-Ersatz die widerrufene alte URL und die neue Passwortprüfung im privaten Fenster. Unter **Freigabe → Von mir** müssen Ersatzzeile und Passwortmarkierung stehen.

Testen Sie bei API-Änderung dieselbe URL ohne bestehende Freigabe-Cookies. Das alte Passwort muss scheitern und das neue funktionieren. Beachten Sie danach die 30 Minuten Gültigkeit zuvor erteilter Freigaben.

## Fehlerbehebung

**Es gibt keine Passwort-ändern-Schaltfläche.** Das ist im aktuellen Web normal. Widerrufen Sie den Link und erstellen Sie Ersatz.

**Die alte URL zeigt nach API-Änderung weiter Inhalt.** Der Browser hat womöglich eine Entsperrfreigabe. Warten Sie deren 30 Minuten ab oder widerrufen Sie bei nötigem sofortigem Zugriffsende.

**Das alte Passwort öffnet scheinbar die Ersatz-URL.** Prüfen Sie das neue Token und nutzen Sie ein neues privates Fenster. Ein bereits entsperrter Browser kann den API-Test derselben URL verfälschen.

**Der Ersatz öffnet ohne Passwort.** Prüfen Sie die Passwortmarkierung unter **Freigabe → Von mir**. Fehlt sie, widerrufen Sie den Ersatz und erstellen Sie einen neuen mit ausgefülltem Passwortfeld vor Absenden.

**Ein benannter Empfänger kann den neuen Link nicht öffnen.** Prüfen Sie, ob die Adresse dieses Empfängers in der Einladungsliste steht. Zuerst muss die Adresse per E-Mail bestätigt werden; danach folgt das Linkpasswort.

## Weitere Anleitungen

- [Freigabelink-Passwort hinzufügen](/sharing/password-link)
- [Freigabelink widerrufen](/sharing/revoke-link)
- [Link im privaten Fenster testen](/sharing/share-preflight-private-window)
- [Link auf benannte Empfänger beschränken](/sharing/named-recipients)

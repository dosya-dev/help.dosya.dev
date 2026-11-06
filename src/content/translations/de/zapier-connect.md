---
{
  "articleId": "hc-zapier-connect",
  "locale": "de",
  "revision": 1,
  "title": "Zapier verbinden und die erste Datei-Automation einrichten",
  "summary": "Erstellen Sie einen passenden API-Schlüssel und fügen Sie dosya zu Zapier hinzu. Richten Sie New File ein, um einen Freigabelink zur hochgeladenen Testdatei zu erstellen.",
  "category": "integrations",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-10 wurden die damalige dosya-Zapier-Einrichtung, Authentifizierungsanforderungen sowie New File-Auslöser und Create Share Link-Aktion geprüft. Lokale Einrichtungs- und API-Schlüsselformularaufnahmen nutzen ein Testkonto. Echte SDK-Verbindung, New File-Beispielsuche und Create Share Link wurden gegen die isolierte lokale API geprüft; neue Versionen ausgeschlossen. Editoranweisungen wurden mit offizieller Zapier-Hilfe abgeglichen. Live-Editor, Callback-Zustellung und veröffentlichter Zap-Durchlauf wurden nicht geprüft. Die Einrichtung verlangt daher ausdrückliche Abschlussprüfungen. Bild- und Wiederholungstexte wurden anhand bestehender Anweisungen und Bildmotiv geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-create-link",
    "hc-revoke-link"
  ],
  "keywords": [
    "Zapier",
    "Zap",
    "Automation",
    "API-Schlüssel",
    "Vollzugriff",
    "New File",
    "Create Share Link",
    "Auslöser",
    "Workspace",
    "Einladung"
  ],
  "sourceRevision": 2,
  "sourceHash": "a44222f24ceb4310283d9d58bf7fe4cb13f377aa0f7c5b1950a92d80369803df"
}
---
Erstellen Sie einen API-Schlüssel mit **Vollzugriff** und **REST-API**. Fügen Sie dosya über die Einladung unter **Integrationen → Zapier** hinzu und verbinden Sie ihn in Zapier. Nutzen Sie zuerst **New File** als Auslöser und **Create Share Link** als Aktion. Testen Sie vor Veröffentlichung mit einer entbehrlichen Datei.

## Vor dem Start

- Sie benötigen ein dosya- und ein Zapier-Konto sowie einen gewöhnlichen Workspace, den Sie automatisieren dürfen.
- Wählen Sie eine entbehrliche Testdatei mit neuem Namen. Das Beispiel erstellt einen öffentlichen Freigabelink. Nutzen Sie dafür Inhalte, die zur Freigabe bestimmt sind, und prüfen Sie die Gültigkeit.
- Prüfen Sie Zapier-Tarif und Kontorichtlinien für den gewünschten Dateiablauf. Weitere Schritte, andere Apps und Organisationsregeln können eigene Anforderungen haben.
- Bereiten Sie einen privaten Zugangsdaten-Speicher für einen eigenen Zapier-API-Schlüssel vor. Dessen vollständiger Wert gehört weder in Screenshots noch in Supportnachrichten.

## Schritte: passenden API-Schlüssel erstellen

1. Öffnen Sie **Profil → API-Schlüssel**. Wählen Sie **API-Schlüssel erstellen** und einen Namen für den Zweck, etwa Zapier-Dateiautomation.
2. Wählen Sie **Vollzugriff**. Die Integration braucht dies für das Ereignisabonnement des Auslösers. Nur lesender oder nur Upload-Zugriff wird für diese Verbindung abgelehnt.
3. Prüfen Sie **Einschränkungen und Gültigkeit**. Erlauben Sie unter **Protokolle** **REST-API**. Für eigene Zugangsdaten dieser Integration können Sie **Nur ausgewählte** und REST-API wählen.
4. Begrenzen Sie bei Bedarf auf den gewünschten Workspace. Lassen Sie die Ordnerbeschränkung leer: Ordnergebundene Zugangsdaten funktionieren über WebDAV oder S3, nicht über das hier genutzte REST.
5. Legen Sie Gültigkeit und Zugriffsregeln bewusst fest. Abgelaufene Zugangsdaten, falsche Adress- oder Zeitbeschränkungen unterbrechen die Automation. Ersetzen Sie zeitlich begrenzte Zugangsdaten rechtzeitig.
6. Prüfen Sie die Zusammenfassung und wählen Sie **Schlüssel erstellen**. Kopieren und speichern Sie den vollständigen API-Schlüssel einmalig privat, bevor Sie das Ergebnis schließen. Die Teilkennung in der Liste kann Zapier nicht authentifizieren.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-permission-2026-10-10.webp">
    <img src="/screenshots/zapier-key-permission-2026-10-10.webp" alt="API-Schlüsselformular für eine Zapier-Testautomation mit gewähltem Vollzugriff unter den möglichen Aktionen." width="512" height="626" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie <strong>Vollzugriff</strong> für das Zapier-Ereignisabonnement. Die Aufnahme zeigt das Formular vor Erstellung und enthält kein API-Geheimnis. <a href="/screenshots/zapier-key-permission-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/zapier-key-restrictions-2026-10-10.webp" alt="Zapier-API-Schlüsselbeschränkungen: REST-API gewählt, Zugriff auf den Workspace Help guide samples begrenzt." width="512" height="678" loading="lazy" decoding="async" />
  </a>
  <figcaption>Erlauben Sie <strong>REST-API</strong> und wählen Sie den gewünschten <strong>Workspace</strong>. Lassen Sie die Ordnerbeschränkung für diese Integration leer. <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: dosya hinzufügen und Zapier verbinden

1. Öffnen Sie in der Web-App **Integrationen → Zapier** oder nach Anmeldung die [Zapier-Einrichtung](https://app.dosya.dev/integrations/zapier).
2. Wählen Sie **Zapier-Einladung öffnen**. Fügen Sie die Integration über die aktuelle Einladung diesem Zapier-Konto hinzu. Nutzen Sie den Link der Einrichtungsseite statt einer alten Kopie. Ihre Zapier-Organisation kann eine Admin-Freigabe für private Apps verlangen.
3. Erstellen Sie in Zapier einen Zap und wählen Sie dosya als Auslöser-App. Fehlt dosya, prüfen Sie, ob Sie die Einladung mit demselben Zapier-Konto angenommen haben.
4. Wählen Sie New File. Dieser Auslöser erfasst neue Dateien in einem Workspace.
5. Fügen Sie bei Aufforderung den vollständigen API-Schlüssel privat in **dosya API key** ein. Bestätigen Sie die erfolgreiche Verbindung vor Einrichtung des Auslösers.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-setup-2026-10-10.webp">
    <img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Seite Integrationen → Zapier mit API-Schlüsselhinweis und Schaltfläche zum Öffnen der Zapier-Einladung." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der <strong>API-Schlüsselhinweis</strong> führt zum Profil. Nutzen Sie die orange Schaltfläche <strong>Zapier-Einladung öffnen</strong>, um die Integration hinzuzufügen. Verbinden Sie danach die Zugangsdaten in Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: New File testen und einen Freigabelink erstellen

1. Wählen Sie im Auslöser **Workspace** den Workspace für neue Dateien. Workspace-gebundene Zugangsdaten müssen denselben Workspace nutzen.
2. Laden Sie dort in dosya eine entbehrliche Testdatei mit neuem Namen hoch, etwa zapier-first-test.txt. Ersetzen Sie keine vorhandene Datei.
3. Wählen Sie im Zapier-Tab **Test** **Test trigger**. Prüfen und wählen Sie einen Dateidatensatz zum Fortfahren. Vergleichen Sie Name, File ID und Ordner. Aktuelle Editoranweisungen stehen unter [Auslöser einrichten](https://help.zapier.com/hc/en-us/articles/8496288188429-Set-up-your-Zap-trigger).
4. Fügen Sie dosya mit **Create Share Link** als Aktion hinzu. Verbinden Sie das gewünschte gleiche Konto mit denselben Zugangsdaten und wählen Sie denselben Workspace.
5. Setzen Sie **Share a** auf **File**. Ordnen Sie **File** dynamisch **File ID** des Auslösers zu, nicht den Dateinamen oder eine feste Testdatei. So verwenden spätere Durchläufe jede neue Datei.
6. Setzen Sie **Expires in days** passend, für diesen Test etwa auf 7. **Access code** schützt optional den Empfängerzugriff und ist kein dosya-Kontopasswort. Prüfen Sie vor dem Test die Freigabefolgen.
7. Der Aktionstest erstellt einen echten Freigabelink. Prüfen Sie **Share URL**, öffnen Sie den Link als Empfänger und bestätigen Sie die richtige Testdatei. Entfernen Sie unerwünschte Testlinks in dosya unter **Freigaben**.
8. Veröffentlichen Sie erst nach Prüfung von Workspace, zugeordneter File ID und Gültigkeit. Laden Sie danach eine zweite Datei mit neuem Namen hoch. Prüfen Sie den Durchlauf samt Aktionsausgabe im Zapier-Verlauf.

Ein Auslösertest liefert Beispieldaten. Ein Aktionstest kann das echte Ergebnis erstellen. Zapier erläutert den Unterschied unter [Zap-Schritte testen](https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Zap-steps). Ein erfolgreicher Editortest ersetzt keine Prüfung nach Veröffentlichung.

## Erwartetes Ergebnis

Der Verbindungstest nimmt die eigenen Zugangsdaten an. Der Auslösertest liefert Metadaten der gewünschten Datei. Der Aktionstest liefert deren Link. Ein neuer Upload nach Veröffentlichung erzeugt einen erfolgreichen Durchlauf mit richtig zugeordneter Datei und Share URL.

Ordnen Sie Felder später hinzugefügter Apps dem richtigen vorherigen Schritt zu. Benötigt ein Schritt eine Freigabe-URL, verwenden Sie etwa die Ausgabe von Create Share Link statt des Dateinamens. Testen Sie externe Ziele mit eigenen Beispieldaten und Empfängern.

## Einschränkungen

New File schließt Uploads aus, die neue Versionen vorhandener Dateien erstellen. Veröffentlichung macht alte Dateien nicht zu neuen Ereignissen. Prüfen Sie einen Live-Durchlauf mit einer neuen entbehrlichen Datei.

Der Auslöser gilt für einen Workspace und hat kein Ordnerfeld. Begrenzen Sie bei Bedarf auf einen Ordner durch eine Bedingung mit **Folder ID**, soweit Ihr Zapier-Dateiablauf dies unterstützt. Prüfen Sie Tarifanforderungen zusätzlicher Schritte.

Ereignisabonnements brauchen Vollzugriff. Begrenzen Sie möglichst auf einen eigenen Workspace und nur REST. Vault ist ein eigener Dateiablauf. Dieses Beispiel nutzt normale Dateien und Freigaben. Die Bilder zeigen dosya-Einrichtung, keinen aufgenommenen Live-Zapier-Editor. Ein veröffentlichter Anbieterdurchlauf wurde nicht getestet.

## Fehlerbehebung

**dosya fehlt in Zapier.** Öffnen Sie die aktuelle Einladung unter Integrationen → Zapier erneut. Nehmen Sie sie mit dem gewünschten Konto an und prüfen Sie die App-Freigaberegeln Ihrer Organisation.

**API-Zugangsdaten werden abgelehnt.** Prüfen Sie vollständige Kopie, Vollzugriff, REST-API, Gültigkeit und Workspace-Umfang. Nutzen Sie weder Ordnerbeschränkung noch Teilkennung aus der API-Schlüsselliste.

**Der Auslösertest liefert kein passendes Beispiel.** Laden Sie eine neue Datei in den gewählten Workspace. Warten Sie auf den Abschluss und testen Sie erneut. Prüfen Sie Workspace-Berechtigungen und wählen Sie den zur Probe passenden Datensatz.

**Erneutes Hochladen löst den Zap nicht aus.** New File schließt neue Versionen vorhandener Dateien aus. Nutzen Sie einen anderen Namen, um eine neue Testdatei zu erstellen.

**Jeder Durchlauf teilt dieselbe Testdatei.** Ersetzen Sie einen festen Wert in File durch File ID des Auslösers. Prüfen Sie die Aktionseingabe im Verlauf und testen Sie mit einer weiteren neuen Datei.

**Der Aktionstest klappt, nach Veröffentlichung passiert nichts.** Prüfen Sie, dass der Zap aktiv ist, die Zugangsdaten gültig sind und danach eine neue Datei hochgeladen wurde. Unterscheiden Sie im Verlauf fehlenden Auslöser und gescheiterte Aktion. Senden Sie den betreffenden Fehler an den [Support](https://dosya.dev/contact/), ohne API-Schlüssel oder private Freigabelinks.

## Häufige Fragen

### Kann New File mit rein lesenden Zugangsdaten genutzt werden?

Nein. Die Verbindung braucht Vollzugriff zum Erstellen ihres Ereignisabonnements.

### Verarbeitet die Veröffentlichung alle vorhandenen Workspace-Dateien?

Nein. Auslösertests können vorhandene Dateien als Beispiele liefern. Der Live-Dateiablauf von New File startet mit neu hinzugefügten Dateien.

### Wie stoppe ich die Automation?

Schalten Sie den Zap aus. Widerrufen Sie seinen eigenen API-Schlüssel, wenn Sie diese Verbindung entfernen möchten. Widerrufen Sie auch Freigabelinks, die nicht mehr funktionieren sollen.

## Verwandte Anleitungen

- [API-Schlüssel verwalten](/developers/api-key)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Freigabelink erstellen](/sharing/create-link)
- [Freigabelink widerrufen](/sharing/revoke-link)

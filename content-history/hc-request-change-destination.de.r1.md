---
{
  "articleId": "hc-request-change-destination",
  "locale": "de",
  "revision": 1,
  "title": "Zielordner einer Dateianfrage ändern",
  "summary": "Leiten Sie künftige Anfrage-Uploads in einen anderen Workspace-Ordner. Erhalten Sie vorhandene Dateien und prüfen Sie Umfang, Sperren, Berechtigungen und Sichtbarkeit.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts und apps/api/src/pages/api/upload-request/[token]/multipart/init.ts geprüft. Produktionsverhalten nicht erprobt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrageziel ändern",
    "Inhaberaktionen für Dateianfragen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
Wenn Sie **Upload-Ziel** ändern und speichern, werden künftig angenommene Dateien dort abgelegt. dosya verschiebt keine gespeicherten Einreichungen. Alte Dateien können daher im vorigen und neuere im neuen Zielordner liegen.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="Zielwechsel: Bearbeitungsformular, Ordnerauswahl, Speichern und Prüfen eines späteren Uploads." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ändern Sie das Ziel künftiger Einreichungen. Prüfen Sie es mit einer unkritischen Datei. Frühere Dateien bleiben am ursprünglichen Speicherort. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verfügbarkeit und Berechtigungen

Die Zielauswahl gibt es im Web. Desktop und Mobilgerät bearbeiten Titel und Nachricht, bieten aber keinen Zielordner an.

Sie brauchen die Berechtigung zur Anfrageverwaltung und **Dateien hochladen**. **Alle Freigabelinks ansehen** erlaubt alle Anfragen, **Eigene Freigabelinks ansehen** nur selbst erstellte. Inhaber und Admin haben normalerweise Gesamtzugriff, Mitglieder verwalten eigene Anfragen, Betrachter keine. Der Zieländerungsendpunkt prüft keinen gesonderten bezahlten Tarif.

Beschränkte Mitglieder wählen nur aktive sichtbare Ordner im erlaubten Unterbaum. Die Workspace-Hauptebene wird auf ihren Stamm abgebildet und umgeht keine Ordnerbeschränkung.

## Schritte

1. Öffnen Sie im Web **Dateianfragen**. Ermitteln Sie die Anfrage nach Titel, Status und Erstellungsdatum.
2. Wählen Sie **Bearbeiten** → **Upload-Ziel**.
3. Wählen Sie den neuen Ordner. **Hauptebene des Workspaces** passt nur für Hauptebenen-Uploads. Bei Beschränkung ist der eigene Stamm die wirksame Hauptebene.
4. Das Ziel muss aktiv, rollensichtbar und nicht vollständig gesperrt sein. Löschen oder sperren Sie es nicht während offener Anfrage.
5. Wählen Sie **Speichern**. Bei Erfolg folgen **Anfrage aktualisiert** und **Ihre Änderungen wurden gespeichert.**
6. Senden Sie eine kleine unkritische Probe über den bestehenden Link. Finden Sie sie im neuen Ordner, bevor weitere Empfänger den Link nutzen.
7. Prüfen Sie den alten Ordner auf frühere Einreichungen. Verschieben Sie sie nur bei passenden Aufbewahrungs- und Zugriffsregeln.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Anfrageübersicht zur Auswahl der richtigen aktiven Anfrage vor Umleitung künftiger angenommener Uploads." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Anfragezeile vor Bearbeitung genau. Derselbe öffentliche Link funktioniert nach Änderung des Empfangsordners weiter. <a href="/screenshots/file-request-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ordnerverhalten nach Speichern

Öffentliche und Empfänger-URLs, Titel, Nachricht, Passwort, Gültigkeit, Erweiterungen, Größe und Dateianzahl bleiben gleich. dosya mailt nicht über Zielwechsel. Hochladende sehen meist Workspace und Anweisungen statt des internen Ordnerpfads.

War **Eigener Ordner pro hochladender Person** aktiv, entstehen künftige Personenordner unter dem neuen Ziel. Der Wechsel führt sie nicht mit Personenordnern am alten Ziel zusammen.

Fertige Uploads bleiben mit ihren Dateien verbunden. Die Inhaberansicht kann daher Dateien an verschiedenen Speicherorten listen. Wenn Sie das alte Ziel wieder auswählen, landen künftige Dateien wieder dort. Bereits abgeschlossene Uploads werden dadurch nicht zurückverschoben.

## Erwartetes Ergebnis

Die öffentliche Adresse bleibt. Die nächste gültige Datei landet im neuen Ordner. Frühere Einreichungen bleiben. Empfänger erhalten keine automatische Mitteilung über den internen Zielwechsel.

## Fehlerbehebung

**Die Auswahl fehlt.** Öffnen Sie dosya im Web. Desktop und Mobilgerät bieten nur **Titel und Nachricht bearbeiten** ohne Ordnerauswahl.

**Speichern liefert „You don't have upload permission in this workspace.“** Bitten Sie einen Admin um **Dateien hochladen** oder bitten Sie eine befugte Person, die Änderung vorzunehmen. Freigabeverwaltung allein reicht nicht.

**dosya meldet „Folder not found in workspace.“** Das Ziel kann entfernt, Workspace-fremd, ausgeblendet oder außerhalb Ihres Unterbaums sein. Wählen Sie einen sichtbaren erlaubten Ordner.

**Die API liefert `folder_locked`.** Eine vollständige Sperre verhindert neue Inhalte. Heben Sie die Sperre auf oder ändern Sie das Ziel vor dem nächsten Upload.

**Ein neuer Upload bleibt am alten Speicherort.** Prüfen Sie das gespeicherte Ziel in **Anfragebearbeitung** und ob der Upload nach der Änderung abgeschlossen wurde. Vor dem Speichern angenommene Dateien bleiben absichtlich im alten Ordner.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

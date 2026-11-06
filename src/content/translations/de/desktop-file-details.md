---
{
  "articleId": "hc-desktop-file-details",
  "locale": "de",
  "revision": 1,
  "title": "Dateidetails in der Desktop-App öffnen",
  "summary": "Öffnen Sie Dateimetadaten in der Desktop-App. Unterscheiden Sie den kompakten Infodialog vom Bereich mit Dateiaktionen und prüfen Sie Sperren, Versionen, Freigaben und Kennungen.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Beschriftungen und zugriffsbeschränkte Aktionen am 2026-10-14 anhand von `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` und `main/menu-template.ts` geprüft. Produktivumgebung nicht geöffnet.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "Desktop-Dateidetails",
    "Desktop-Dateivorschau",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
dosya bietet zwei Informationsansichten. **Ansicht → Dateidetails anzeigen** öffnet rechts den Bereich **Dateidetails** für genau eine ausgewählte Datei. Bei Ordnern öffnet sich dieser Bereich nicht. Der Kontextmenübefehl **Info** einer Datei oder eines Ordners öffnet den kompakten Metadatendialog ohne Bearbeitungsfunktionen.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Desktop-Dateidetails: eine Datei auswählen, Metadaten prüfen und das Ansehen von Informationen von Dateiänderungen unterscheiden." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie genau eine Datei und öffnen Sie deren Informationen. Vergleichen Sie vor jeder Aktion Name und ID. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Öffnen Sie **Dateien** im richtigen Workspace und suchen Sie die gewünschte Datei.
- Wählen Sie genau eine Datei, bevor Sie das App-Menü nutzen. **Dateidetails anzeigen** ist auf der Dateiseite bei genau einem ausgewählten Eintrag aktiv. Der Bereich öffnet sich aber nur, wenn Sie eine Datei und keinen Ordner ausgewählt haben.
- Das Öffnen von **Info** ändert den Eintrag nicht, lädt ihn nicht herunter und löscht ihn nicht. Aktionen im Seitenbereich können Cloud-Daten ändern. Prüfen Sie zuerst den Dateinamen.
- Mitglieder brauchen Zugriff auf die Dateiliste. Löschen, Teilen, Wiederherstellen und Kommentieren unterliegen weiterhin Rolle, Inhaberschaft, Ordnerbereich und Sperrregeln.

## Schritte

1. Wählen Sie genau eine Datei unter **Dateien**. Wählen Sie **Ansicht → Dateidetails anzeigen** oder drücken Sie **Command-I** unter macOS bzw. **Ctrl-I** unter Windows oder Linux. Rechts öffnet sich **Dateidetails**. Bei einem ausgewählten Ordner öffnet sich dieser Bereich nicht.
2. Prüfen Sie im Tab **Details** Vorschau, Versionsverlauf, **Eigenschaften**, aktive **Freigabelinks** und die verfügbaren Aktionen **Datei ansehen**, **Herunterladen**, **Teilen**, **Kopieren** und **Datei löschen**. Der Tab **Kommentare** zeigt die Diskussion zur Datei.
3. Klicken Sie für kompakte Metadaten mit der rechten Maustaste auf eine Datei oder einen Ordner und wählen Sie **Info**. Prüfen Sie Name und Typ in der Kopfzeile, bevor Sie die Zeilen lesen.
4. Der Dateidialog zeigt gegebenenfalls **Art**, **Größe**, **Speicherort**, **Erstellt**, **Geändert**, **Versionen**, **Hochgeladen von**, **Region**, **Freigabe**, **Status** und **ID**. Der Ordnerdialog zeigt stattdessen Anzahl der Einträge, Gesamtgröße und Ordnermetadaten. Größen erscheinen in einer gut lesbaren Einheit und als genaue Bytezahl.
5. Lesen Sie **Status** genau. Ein sichtbarer Eintrag ohne Beschränkung zeigt **Standard**. Weitere Kennzeichnungen sind **Gesperrt**, **Sperre** oder **Verborgen**. Wählen Sie die ID-Zeile mit dem Hinweis **ID kop.**, wenn der Support oder ein API-Ablauf die stabile Kennung benötigt. Wählen Sie abschließend **Schließen**. **Info** bietet keine Speicherfunktion.
6. Geben Sie bei einer Datei mit `full_lock` das Passwort unter **Passwort eingeben** ein und wählen Sie **Entsperren**. Bis der Server ein Entsperrtoken liefert, blendet der Bereich Versionen und Freigabelinks aus und zeigt **Diese Datei ist gesperrt.** Bei ungültiger Eingabe erscheint der Serverfehler oder **Das Passwort ist falsch.** Bei Verbindungsfehlern erscheint **Server nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.**

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="dosya-Desktop-Oberfläche zum Öffnen von Files und Metadaten eines einzelnen ausgewählten Eintrags." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie den aktiven Workspace und jeweils eine Datei, damit sich Dialog und Seitenbereich auf den gewünschten Eintrag beziehen. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Dateiname und Kennung stimmen zwischen Dateizeile und geöffneter Ansicht überein. **Info** zeigt gespeicherte Datei- oder Ordnermetadaten, ohne sie zu ändern. **Dateidetails anzeigen** bietet die verfügbaren Informationen und Aktionen für die einzelne Datei. Eine vollständig gesperrte Datei bleibt unzugänglich, bis das richtige Passwort akzeptiert wurde.

Das Wiederherstellen einer Version, der Widerruf einer Freigabe und das Löschen sind separate Änderungen. Bei erfolgreicher Wiederherstellung erscheinen **Wiederhergestellt** und **Auf Version vN wiederhergestellt.** Ein Widerruf kann mit **Widerruf nicht möglich.** / **Der Freigabelink ließ sich nicht widerrufen.** scheitern. Löschen nutzt den normalen Papierkorbweg und geschieht nicht allein durch das Öffnen der Details.

## Fehlerbehebung

**Dateidetails anzeigen ist deaktiviert.** Kehren Sie zu Dateien zurück und wählen Sie genau einen Eintrag. In anderen Ansichten sowie bei keiner oder mehrfacher Auswahl ist der Befehl deaktiviert.

**Ein Ordner ist gewählt, aber der Seitenbereich öffnet sich nicht.** Die Auswahlprüfung des Menüs zählt auch Ordner. Der Seitenbereich öffnet sich jedoch nur für Dateien. Klicken Sie mit der rechten Maustaste auf den Ordner und wählen Sie **Info** für den kompakten Metadatendialog.

**Speicherort fehlt.** Die Zeile erscheint nur bei vorhandener Angabe. Prüfen Sie die Pfadnavigation oder den Ordnerpfad in Dateien. Das Fehlen bedeutet nicht, dass die Datei auf der obersten Workspace-Ebene liegt.

**Versionen oder Freigabelinks fehlen.** Bei nur einer Dateiversion erscheint kein Versionsverlauf. Widerrufene Links werden ausgefiltert. Eine vollständig gesperrte Datei lädt beide Listen erst nach dem Entsperren.

**Metadaten wirken veraltet.** Schließen Sie den Bereich oder Dialog, laden Sie die Dateiliste neu und öffnen Sie den Eintrag mit derselben ID. Unterscheiden Sie gleichnamige Kopien anhand der ID, statt auf den Dateinamen zu achten.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Dateivorschau nutzen](/files/preview-files)

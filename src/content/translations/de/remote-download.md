---
{
  "articleId": "hc-remote-download",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei per direkter URL in Ihren Workspace herunterladen",
  "summary": "Geben Sie dosya eine direkte HTTPS-Datei-URL. Wählen Sie den Zielordner, verfolgen Sie den Serverabruf und beheben Sie typische Quell- oder Kontingentfehler.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Downloadformular, Zielauswahl, Übertragungsstatus, Fortschritt, Abbruch und Quellfehlermeldungen am 2026-10-12 mit lokaler Web-App und API abgeglichen. Der Screenshot nutzt isolierte fiktive URLs.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "Download per URL",
    "Direkte Datei-URL",
    "Datei abrufen",
    "Serverseitiger Download",
    "In Workspace herunterladen",
    "HTTPS-Dateilink"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
Mit einem Download per URL ruft dosya eine Datei über direktes HTTPS in einen normalen Workspace-Ordner ab. Die Übertragung von der Quelle läuft auf dosya-Servern und nicht über Ihre lokale Verbindung.

## Vor dem Start

- Nutzen Sie einen direkten HTTPS-Link zur Datei selbst. Freigabeseiten von Google Drive, Dropbox oder anderen Diensten sind keine direkten Dateilinks.
- Wählen Sie den Ziel-Workspace und prüfen Sie Ihre Upload-Berechtigung.
- Prüfen Sie freien Speicher sowie Größen- und Dateityprichtlinien des Workspaces.
- Verwenden Sie nur Quellen, die Sie kopieren dürfen.
- Diese Schritte erstellen eine normale Workspace-Datei. Das Ergebnis landet nicht im Vault.

## Schritte: Download per URL starten und verfolgen

1. Öffnen Sie **Integrationen → Direktdownload**.
2. Prüfen Sie den aktiven Workspace über der Seitenleiste.
3. Fügen Sie die vollständige direkte HTTPS-Datei-URL ein.
4. Öffnen Sie die Ordnerauswahl, wählen Sie das Ziel und prüfen Sie den Namen. **Stammordner** ist der Workspace-Stammordner.
5. Wählen Sie **Datei abrufen**.
6. Verfolgen Sie **Queued**, **Downloading** und **Finalizing** bis **Fertig**. Nach dem Start können Sie die Seite schließen und später nachsehen.
7. Öffnen Sie **Dateien**, gehen Sie zum Ziel und bestätigen Sie Dateinamen und Größe.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="dosya-Downloadseite mit direktem Link, Zielordner, Abrufschaltfläche und Beispielen für laufende, fertige und gescheiterte Downloads." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Download per URL zeigt Fortschritt und Endstatus. URLs und Dateien im Screenshot sind isolierte fiktive Beispiele. Eine Freigabeseite scheitert, weil sie kein direkter Dateilink ist. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Download erreicht **Fertig**. Die vollständige Datei erscheint im gewählten normalen Workspace-Ordner. Das lokale Gerät musste die Quelldaten nicht weiterleiten.

## Grenzen und Anforderungen an die Quelle

- Nur direkte HTTPS-Dateilinks werden angenommen. Seiten mit Klick, Cookie, interaktiver Anmeldung oder Freigabeablauf des Dienstes können scheitern.
- Die Quelle muss genug Angaben für einen sicheren Abruf liefern. Unbekannte Größen können abgelehnt werden.
- Speicher-, Größen-, Dateityp-, Berechtigungs- und Zielsperrregeln des Workspaces gelten weiter.
- Ändert sich die Quelle während der Übertragung, kann dosya stoppen, statt ein widersprüchliches Ergebnis zu speichern.
- Ausblenden eines fertigen Downloads ist von der Löschung seiner Datei unter **Dateien** getrennt.

## Fehlerbehebung

**Kein direkter Dateilink.** Öffnen Sie die unterstützte Importintegration des Dienstes oder besorgen Sie eine erlaubte URL, die direkt Dateidaten liefert. Eine kopierte Browser-Freigabeseite reicht nicht.

**Diese Adresse ist nicht zulässig.** Nutzen Sie eine normale öffentliche HTTPS-Dateiquelle. Private, lokale oder anderweitig gesperrte Netzwerkziele werden abgelehnt.

**Dateigröße unbekannt oder Datei zu groß.** Nutzen Sie eine Quelle mit Größenangabe. Prüfen Sie, ob die Datei die aktuellen Konto- und Workspace-Grenzen einhält.

**Nicht genug Speicher.** Prüfen Sie Workspace-Nutzung, gelöschte Elemente und Obergrenzen. Schaffen Sie Speicher oder wählen Sie vor dem nächsten Versuch einen Workspace mit genug Kontingent.

**Datei auf dem Quellserver geändert.** Warten Sie auf eine stabile Quelle. Besorgen Sie einen neuen direkten Link und starten Sie einen neuen Download.

**Die Verbindung zur Quelle ließ sich nicht herstellen. oder Source returned HTTP error.** Prüfen Sie, ob die Quelle online ist und die URL ohne Ihre angemeldete Browsersitzung weiter gilt.

**Ziel ist eine gesperrte Sicherung.** Wählen Sie einen normalen, beschreibbaren Ordner, den Ihre Rolle erlaubt.

## Weitere Anleitungen

- [Dateien und Ordner vom Gerät hochladen](/uploading/files-and-folders)
- [Dateien von dosya herunterladen](/uploading/download-files)
- [Speichernutzung und Kontingentprüfung verstehen](/uploading/storage-usage)
- [Aus Google Drive importieren](/integrations/google-drive)

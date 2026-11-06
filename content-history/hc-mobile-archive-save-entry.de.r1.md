---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen Archiveintrag mobil speichern",
  "summary": "Speichern Sie einen unterstützten Archiveintrag mobil in Dosya. Wählen Sie ein erlaubtes Ziel und beachten Sie die Obergrenze von 4 GiB, Namenskollisionen, Berechtigungen und Kontingent.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts und apps/api/src/pages/api/files/[id]/archive/save.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Archiveintrag mobil speichern",
    "Mobile Dateiwerkzeuge",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
Die mobile Dosya-App kann einen Eintrag aus einem gespeicherten ZIP-, ISO- oder IMG-Archiv als neue Cloud-Datei speichern. Das Archiv bleibt unverändert; die entpackte Datei belegt Speicher im Ziel-Workspace.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Dunkle Grafik mit vier Schritten: Archiveintrag, Speichern wählen, Ziel wählen, Ergebnis prüfen und erneut laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie mobil ein Archiv, wählen Sie einen Eintrag und ein Ziel, speichern Sie ihn und öffnen Sie das Ergebnis erneut. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Eignung und Zugriff**

Der Eintrag muss STORE oder DEFLATE nutzen und darf nicht verschlüsselt sein. Unkomprimiert sind höchstens 4 GiB erlaubt. Sie benötigen Uploadberechtigung für das Ziel; die Archivbytes müssen über die Vorschauprüfung verfügbar sein. Eine gesperrte Quelle oder reiner Lesezugriff kann die Extraktion verhindern, obwohl der Endpunkt keine gesonderte Downloadberechtigung verlangt.

## Schritte

1. Öffnen Sie das Archiv mobil in Dosya und suchen Sie den Dateieintrag. Passwortgesperrte Einträge melden **Dieser Eintrag ist passwortgeschützt und lässt sich nicht öffnen.** Nicht unterstützte Komprimierung meldet **Die App kann den Eintrag wegen des Komprimierungsverfahrens nicht öffnen.**
2. Öffnen Sie **„_filename_“ in dosya speichern**. Die Zielansicht heißt **Speichern in …** und zeigt **_filename_ aus archive wird gespeichert**.
3. Wählen Sie einen Ordner mit Uploadberechtigung. Vollständige Zielsperre, zugewiesene Stammordnergrenze, fehlender Uploadzugriff, Dateigrößenregel oder zu wenig Speicher können das Speichern verhindern.
4. Wählen Sie **Hier speichern** und warten Sie auf **„_name_“ in dosya gespeichert**. Bei einer Namenskollision wird ein sicheres Zahlensuffix ergänzt, statt die vorhandene Datei zu überschreiben.
5. Öffnen Sie die neue Datei am Ziel und vergleichen Sie den Namen und die Größe in Bytes mit dem Archiveintrag.


**Fehler und Abhilfe**

Die API kann **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** oder **Could not write the extracted file to storage** melden. Beheben Sie den gemeldeten Ziel-, Zugriffs-, Kontingent- oder Archivfehler und versuchen Sie es erneut.

Das Speichern eines Ordners ist eine andere Aktion für höchstens 500 geeignete Dateien. Bei Abbruch oder späterem Fehler können frühere Dateien gespeichert bleiben. Ein Fehler bei einem einzelnen Eintrag sollte keinen nutzbaren Zieldatensatz erzeugen. Späteres Löschen der entpackten Datei entfernt ihren Quelleintrag nicht aus dem Archiv.

## Erwartetes Ergebnis

Ein geeigneter Eintrag wird als eigene Dosya-Datei in den gewählten Ordner gestreamt, bei Bedarf mit kollisionssicherem Namen. Das Quellarchiv bleibt unverändert.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Duplikate prüfen](/files/review-duplicates)

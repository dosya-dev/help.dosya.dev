---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien zu einer Dateianfrage hinzufügen",
  "summary": "Prüfen Sie Dateien vor Auswahl, Ordnerwahl, Ablegen, Einfügen, Fotomediathek oder Kamera. Überwachen Sie danach die automatische Warteschlange mit drei gleichzeitigen Dateien.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Begrenzte Korrektur zum automatischen Upload am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten Tests öffentlicher Anfragen geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Frühere Bereitstellungsbilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden geprüften Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage und kein Upload ausgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "Dateien für eine Dateianfrage auswählen",
    "Dateien über eine Dateianfrage hochladen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
Angenommene Dateien starten sofort beim Hinzufügen. Es gibt keinen separaten Uploadknopf und keine zugesicherte Prüfpause. Prüfen Sie Dateien, Anfrageziel und Regeln vor Bestätigung der Auswahl, Ablegen eines Ordners oder Einfügen von Dateien.

## Schritte

1. Öffnen Sie die aktive Anfrage. Lesen Sie Ziel, Absender, Nachricht und Regeln. Füllen Sie **Your name (optional)** und **Your email (optional)** nur für eine gewünschte Personenordnerbezeichnung aus.
2. Prüfen Sie Dateien und Ordnerbaum auf dem Gerät. Nutzen Sie am Desktop **Browse files** oder **Choose a folder**, den Auswahlbereich, Ziehen eines Baums auf die Seite oder Einfügen kopierter Dateien. Touchgeräte bieten **Photo library**, **Take a photo** und **Browse files** statt Ziehen und Ablegen. Jede Ergänzung kann den Upload sofort starten.
3. Prüfen Sie die Liste nach jeder Ergänzung. Aktive Zeilen zeigen Prozent und übertragene Bytes. Ordnerwahl und Ablegen erhalten relative Unterordner. Stimmen Name, Größe, Änderungszeit und Pfad mit einer lokalen Zeile überein, wird die Auswahl übersprungen. Das prüft Auswahl-Duplikate, keine Inhaltsbytes.
4. Entfernen Sie ungewollte wartende oder abgelehnte Zeilen mit ×. Aktive Zeilen bieten **Cancel _filename_** und verschwinden nach Abbruch. Ein Abbruch garantiert weder, dass dosya keine Bytes empfangen hat, noch, dass ein Serverabschluss rückgängig gemacht wurde.
5. Lesen Sie jede Zeile mit **cannot be sent**. Korrigieren Sie die Quelldatei vor dem ebenfalls automatisch startenden Ersatz. Angenommene wartende Zeilen belegen vorläufige Plätze; abgelehnte und gescheiterte Zeilen mindern die lokale Restplatzrechnung nicht.
6. Lassen Sie die Seite offen. dosya überträgt höchstens drei Dateien gleichzeitig. Über 50 MiB entstehen 10-MiB-Teile, höchstens drei gleichzeitig je Datei. Warten Sie auf Häkchen und Empfangsbeleg.

## Erwartetes Ergebnis

Angenommene Zeilen starten automatisch und behalten die Ordnerstruktur. Vorab abgelehnte senden keinen Inhalt. Entfernen einer wartenden Zeile verhindert deren lokalen Start; Abbruch einer aktiven Zeile belegt kein Fehlen einer Serverkopie. Prüfen Sie Empfangsliste und Empfangsbeleg vor erneutem Senden oder Zurückziehen einer Einreichung.

**Cancel all** bricht aktive Browseranfragen ab und entfernt wartende Zeilen. Fügen Sie eine abgebrochene Datei erst erneut hinzu, nachdem Sie fehlenden Serverempfang geprüft haben. Multipart-Abbruch und Platzfreigabe sind Versuche ohne Erfolgsgarantie; die Uploadanleitung beschreibt unklare Ergebnisse.
**Bei Personenordnern wählt dosya nach Name, über das Zugangs-Token `?r=` aufgelöster Einladungsadresse, eingegebener E-Mail, abgelegtem Stammordner, dann Gastcode.**

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Dateianfragefehler beheben](/sharing/troubleshoot-file-request)

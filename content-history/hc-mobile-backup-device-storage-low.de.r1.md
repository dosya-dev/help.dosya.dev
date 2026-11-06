---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "de",
  "revision": 1,
  "title": "Gerätespeicher bei pausierter Fotosicherung freigeben",
  "summary": "Beheben Sie Sicherungspausen durch vollen Telefonspeicher. Entfernen Sie nur Originale vom Gerät, deren Cloud-Kopie bestätigt ist, und versuchen Sie offene Uploads erneut.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand des aktuellen lokalen Produktcodes für mobile Sicherungsvorbereitung, Pause, Free up space und Wiederholung geprüft. Die Anleitung trennt Gerätespeicher vom Cloud-Speicherkontingent des Workspace. Darstellung und wiederholte Texte anhand der bestehenden Aufgabenschritte und des Screenshot-Themas geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobile Sicherung Gerätespeicher voll",
    "Telefonspeicher für Sicherung freigeben",
    "Cloud-Speichersicherung",
    "Fotosicherung pausiert",
    "mobile dosya-Sicherung"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
dosya kann die mobile Sicherung mit **Auf diesem Gerät reicht der freie Speicher nicht, um die nächsten Fotos vorzubereiten.** pausieren. Gemeint ist der Telefonspeicher, nicht das Speicherkontingent Ihres Workspace. Auf dem iPhone werden Dateien für Uploads bei gesperrtem Bildschirm vorübergehend vorbereitet, bevor sie an das Betriebssystem übergeben werden. Nach bestätigtem Upload entfernt dosya jede vorbereitete Kopie. Das nächste Upload-Paket braucht dennoch genug lokalen Speicher zum Start.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Gerätespeicher bei pausierter Sicherung freigeben: dosya prüft den aktuellen Workspace. Jeder Kandidat wird erneut beim Server geprüft, nicht nur anhand des lokalen Sicherungsverlaufs. Tippen Sie auf Remove originals und bestätigen Sie den Systemdialog." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bedienübersicht: Erkennen Sie eine Pause wegen Gerätespeichermangels, öffnen Sie Speicher freigeben, prüfen Sie bestätigte Originale und starten Sie die Sicherung erneut. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

1. Öffnen Sie dosya und wählen Sie den Tab **Sicherung**.
2. Lesen Sie den Eintrag unter **Elemente mit Handlungsbedarf: _N_**. Bei Gerätespeichermangel fehlt freier Speicher **auf diesem Gerät**. Bei einem vollen Workspace nennt die Meldung stattdessen dessen Speichergrenze.
3. Prüfen Sie die Speicherleiste auf der Sicherungsseite. Hat der Workspace noch freien Cloud-Speicher, geben Sie zuerst Telefonspeicher frei, bevor Sie den Workspace-Tarif ändern.
4. Behalten Sie ausstehende Elemente bei. Sie können in späteren Sicherungsläufen weiterverarbeitet werden. Eine erneute Fotoauswahl ist nicht nötig.

## Schritte: Gerätespeicher sicher freigeben

1. Öffnen Sie in der mobilen App **Einstellungen** → **Sicherungseinstellungen**.
2. Tippen Sie unter **Speicher auf diesem Gerät** auf **Speicher freigeben**.
3. Warten Sie auf die Prüfung des aktuellen Workspace. dosya prüft jedes infrage kommende Element erneut beim Server, statt sich nur auf den lokalen Sicherungsverlauf zu verlassen.
4. Prüfen Sie **Zum Entfernen bereit**, die geschätzte Anzahl der Fotos und Videos sowie die freigebbare Datenmenge.
5. Prüfen Sie **Auf diesem Gerät behalten**. Diese Elemente konnten im Workspace nicht bestätigt werden und werden nicht entfernt.
6. Tippen Sie auf **_N_ Originale löschen** und bestätigen Sie den Dialog des Betriebssystems.

Vom Gerät entfernte Originale bleiben im dosya-Cloud-Speicher. Die mobile App kann sie derzeit nicht mit einem Tippen in der Fotomediathek wiederherstellen. Laden Sie daher Dateien, die Sie lokal benötigen, vor dem Entfernen herunter.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile dosya-Verfügbarkeitsseite mit automatischer Fotosicherung in voller Auflösung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die mobile Sicherung kopiert Originale in voller Auflösung in Ihren Workspace. Speicher freigeben bietet nur Originale zum Entfernen an, deren Cloud-Kopie im Workspace aktuell bestätigt ist. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Sie können auch über die Speichereinstellungen des Telefons Speicher freigeben. Löschen Sie bei ausstehenden Uploads keine dosya-App-Daten und deinstallieren Sie die App nicht: Dadurch kann der lokale Übertragungszustand verloren gehen.

## Sicherung erneut versuchen

Kehren Sie zu **Sicherung** zurück und tippen Sie auf die Sicherungsschaltfläche. Der manuelle Versuch hebt die gespeicherte automatische Sicherungspause auf und scannt offene Uploads erneut. Lassen Sie dosya offen, bis Scan oder Upload Fortschritt zeigen. Lassen Sie dosya auf dem iPhone in der App-Auswahl, wenn **Upload bei gesperrtem Bildschirm** aktiv ist.

Die Wiederherstellung ist abgeschlossen, wenn die Speichermangel-Warnung verschwindet, die Zahl der offenen Elemente sinkt und die letzte Aktivität hochgeladene Elemente zeigt. Kehrt die Warnung sofort zurück, geben Sie mehr Gerätespeicher frei und versuchen Sie es mit angeschlossenem Ladegerät erneut.

## Fehlerbehebung

**Die Meldung betrifft Workspace-Speicher.**

Das Bereinigen des Geräts hilft nicht bei einem vollen Workspace. Wählen Sie den richtigen Workspace und prüfen Sie seine Speicherleiste. Prüfen Sie den Papierkorb und löschen Sie nur nicht mehr benötigte Elemente endgültig. Das lässt sich nicht rückgängig machen. Alternativ erhöhen Sie das Speicherkontingent. Öffnen Sie dann Sicherung und tippen Sie zum Wiederholen auf die Sicherungsschaltfläche.

## Erwartetes Ergebnis

Die Gerätespeicher-Warnung verschwindet, die Zahl der offenen Elemente beginnt zu sinken und die letzte Sicherungsaktivität verzeichnet hochgeladene Elemente im richtigen Workspace.

## Grenzen und wichtige Details

Speicher freigeben bietet nur Medien an, die der gewählte Workspace aktuell bestätigt. Die Funktion stellt keine entfernten Originale auf dem Telefon wieder her und hilft nicht bei einem vollen dosya-Workspace.

## Weitere Anleitungen

- [Fehlerhafte Sicherungselemente erneut versuchen](/files/mobile-backup-retry-failed)
- [Mobile Sicherungseinstellungen wählen](/files/mobile-backup-settings)

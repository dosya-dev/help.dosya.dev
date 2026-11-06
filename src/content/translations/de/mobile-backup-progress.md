---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "de",
  "revision": 1,
  "title": "Fortschritt der mobilen Cloud-Sicherung überwachen",
  "summary": "Erkennen Sie Sicherungs-, Warte-, Fehler-, Warteschlangen-, Scan-, Upload- und Pausenzustände in dosya. Prüfen Sie eine neue Cloud-Kopie, bevor Sie das Original auf dem Telefon entfernen.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand aktueller lokaler Produktquellen zu mobiler Sicherungsabdeckung, Fortschrittsring, Zuständen, Live-Aktivität, Hintergrundaufgaben, Fehlerzahlen, Verlauf und Workspace-Prüfung verifiziert. Bildbezug und wiederholte Texte anhand bestehender Aufgabenanleitung und Screenshot-Thema geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "Fortschritt der mobilen Sicherung",
    "Status der Cloud-Fotosicherung",
    "Fortschritt beim Foto-Upload",
    "Sicherung ausstehend",
    "Sicherung pausiert",
    "Mobile dosya-Sicherung"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Ein Foto ist erst gesichert, wenn sein Upload abgeschlossen ist und sich die Cloud-Kopie öffnen lässt. Der dosya-Tab **Sicherung** trennt die Sicherungsabdeckung der Mediathek von der aktuellen Übertragung: Der Ring zeigt den gesicherten Anteil des gewählten Umfangs, die Aufschlüsselung die noch offenen Elemente. **Aktivität** zeigt die Arbeit des aktuellen oder vorigen Sicherungslaufs.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Schritte für „Monitor mobile cloud backup progress“: X of Y protected lesen. Die Gesamtzahl ist die zugängliche Mediathek nach dosya-Filtern, nicht unbedingt jedes Telefonfoto. Nach Ende des Laufs Files im selben Workspace und das neue Testfoto öffnen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oberflächengrafik: Lesen Sie den Ring zur Sicherungsabdeckung, prüfen Sie die Zahlen und Activity und öffnen Sie dann eine neue Cloud-Kopie. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Prüfen Sie den Workspace oben im Tab Sicherung.
- Prüfen Sie unter **Was gesichert wird**, welche Geräteordner, Medientypen, Datumsbereiche und Dateigrößen zur gesamten Sicherungsabdeckung zählen.
- Halten Sie ein neues, nicht vertrauliches Foto zur Prüfung bereit.
- Stellen Sie sicher, dass Netzwerkverbindung und Stromversorgung den **Sicherungseinstellungen** entsprechen.

## Schritte: Sicherungsfortschritt lesen

1. Öffnen Sie **Sicherung**.
2. Lesen Sie den Status in der Mitte des Rings zur Sicherungsabdeckung:
   - **Scan läuft…** heißt: dosya sucht geeignete Elemente in der Mediathek.
   - **Sicherung läuft** heißt: Mindestens ein Upload ist aktiv.
   - **Pausiert, bis WLAN verfügbar ist**, **Pausiert bis zum Aufladen** oder **Offline** bezeichnet einen vorübergehenden Wartezustand.
   - **Abkühlphase…** heißt: Die Sicherung wird nach dem Abkühlen automatisch fortgesetzt.
   - **Pausiert** ohne vorübergehenden Wartezustand weist auf einen gespeicherten Fehler hin. Beheben Sie ihn und versuchen Sie es erneut.
   - **Geschützt** heißt: Die automatische Sicherung ist aktiviert, arbeitet aber gerade nicht.
3. Lesen Sie **Geschützt: X von Y**. Die Gesamtzahl ist die zugängliche Mediathek nach dosya-Filtern, nicht unbedingt jedes Foto auf dem Telefon.
4. Vergleichen Sie **Gesichert**, **Ausstehend** und **Fehler**. Tippen Sie bei Fehlern oder wegen ihrer Größe übersprungenen Elementen auf Fehler.
5. Scrollen Sie zu **Aktivität**. Während eines Laufs sehen Sie Scans, die Anzahl der Elemente in der Warteschlange, den Upload-Fortschritt je Datei und bis zu fünf aktuelle Fehler.
6. Prüfen Sie im Sicherungsverlauf Zeit, Workspace, Uploadzahl, bereits gesicherte Elemente und Fehler früherer Läufe.
7. Sobald der Lauf ruht, öffnen Sie **Dateien** im selben Workspace und dort das neue Testfoto.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile dosya-Seite zur automatischen Fotosicherung in voller Auflösung und zum Fortschritt." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie Backup für den aktuellen Übertragungszustand und Files zur abschließenden Prüfung der Cloud-Kopie. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Mit jedem abgeschlossenen Upload steigt die Zahl der gesicherten Elemente und sinkt die der ausstehenden. Der Aktivitätsverlauf erfasst den abgeschlossenen Sicherungslauf im gewünschten Workspace. Nach Neuladen lässt sich das Testfoto in dosya öffnen.

## Grenzen und wichtige Details

- Durch Datum, Ordner, Medientyp oder Größe ausgeschlossene Elemente zählen nicht zur gesicherten Gesamtzahl.
- Fehlerhafte und wegen ihrer Größe übersprungene Elemente werden getrennt abgeschlossen. Daher kann **Ausstehend** null erreichen, obwohl **Fehler** oder **zu groß** noch geprüft werden müssen.
- Eine iPhone-Hintergrundaufgabe in der Warteschlange kann weiterlaufen, nachdem die JavaScript-Uploadliste geleert wurde. Die Ansicht zeigt **Upload im Hintergrund.**
- Löschen Sie das Original auf dem Telefon nicht allein wegen eines abgeschlossenen Scans. Öffnen Sie zuerst die Cloud-Kopie.

## Fehlerbehebung

**Die Gesamtzahl ist kleiner als die Telefonmediathek.** Prüfen Sie eingeschränkten Fotozugriff und alle Sicherungsfilter. Der Ring beschreibt den gewählten Umfang.

**Der Fortschritt pausiert.** Lesen Sie den Hinweis. Stellen Sie bei vorübergehendem Warten WLAN oder Strom wieder her. Beheben Sie bei blockierender Pause Probleme mit Speicher, Mitgliedschaft oder Uploadberechtigung. Tippen Sie einmal zum Wiederholen.

**Eine Datei bleibt fehlerhaft.** Öffnen Sie die Fehleransicht, lesen Sie die Fehlermeldung und versuchen Sie es nach der Behebung erneut. Automatische Wiederholungen enden, sobald die Versuchsgrenze erreicht ist.

**Die Zahl änderte sich nach dem Löschen von Telefonmedien.** Die Sicherungsabdeckung wird aus der aktuell zugänglichen Mediathek neu berechnet. Der Uploadverlauf kann weiterhin Einträge von Elementen enthalten, die bereits vom Gerät entfernt wurden.

## Verwandte Anleitungen

- [Mobile Sicherung einrichten](/files/mobile-photo-backup)
- [Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

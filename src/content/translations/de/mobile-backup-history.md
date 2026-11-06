---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "de",
  "revision": 1,
  "title": "Verlauf der mobilen Sicherung prüfen",
  "summary": "Lesen Sie den gerätelokalen Sicherungsverlauf: gesicherte, bereits gesicherte und fehlerhafte Elemente sowie Läufe ohne neue Elemente. Beachten Sie die Aufbewahrung und die Folgen der Abmeldung.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts und apps/mobile/app/(tabs)/backup.tsx geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Verlauf der mobilen Sicherung",
    "Status und Widgets der mobilen Sicherung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
Die mobile **Aktivität** fasst letzte Sicherungsläufe gerätelokal zusammen. Suchen Sie dort einen Lauf und prüfen Sie wichtige Dateien unter **Dateien** in der Cloud. Ein Eintrag ist kein bytegenauer Empfangsbeleg.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Dunkle Grafik mit vier Schritten: mobile Sicherungsaktivität, letzte Laufzahlen, Ergebnisprüfung und erneutes Laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie die mobile Sicherung, prüfen Sie den letzten Lauf, vergleichen Sie übertragene, übersprungene und fehlerhafte Elemente und öffnen Sie die Aktivitätsansicht erneut. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was ein Verlaufseintrag zeigt**

Jeder Eintrag beginnt mit dem formatierten Zeitpunkt des Laufs und dem Workspace-Namen. Die zweite Zeile beginnt mit **_N_ gesichert**; bei Werten über null folgen **_N_ bereits gesichert** und **Fehlerhafte Elemente: _N_**. Sind alle drei Werte null, steht dort **Nichts Neues**. Die gespeicherte Zahl zu großer übersprungener Elemente erscheint in diesem Eintrag nicht.

## Schritte

1. Öffnen Sie den Tab **Sicherung** und scrollen Sie zu **Aktivität**. Bei laufender Arbeit können **Mediathek wird durchsucht…**, einzelne Upload-Prozente, eine Warteschlangenzahl und bis zu fünf aktuelle Fehlerzeilen erscheinen, gefolgt von **Weitere Fehler: _N_.**.
2. Suchen Sie den neuesten Eintrag für den gewünschten Workspace. Neueste Läufe stehen oben; jede Seite zeigt sechs Läufe.
3. Vergleichen Sie die Zahlen mit dem aktuellen Zustand und der Ansicht **Problemfälle**. Ein Lauf kann Fehler ausweisen; zu große Elemente bilden eine eigene Größenlimit-Kategorie.
4. Öffnen Sie **Dateien** und prüfen Sie mehrere erwartete Cloud-Dateien: Zielordner, Größe und lesbaren Inhalt.
5. Bei **Noch keine Sicherungen.** prüfen Sie, ob ein Lauf tatsächlich Arbeit erledigt hat. Ein manueller Lauf ohne Arbeit kann den Zustand zum letzten Lauf aktualisieren, ohne einen leeren Verlaufseintrag hinzuzufügen.


**Aufbewahrung und Datenschutz**

Die lokale SQLite-Tabelle speichert die 100 neuesten Sicherungsläufe und entfernt ältere Einträge. Der Verlauf liegt auf diesem Gerät und wird nicht als Kontoverlauf synchronisiert. Beim Abmelden wird die Tabelle vollständig geleert, da ihre Einträge nicht so getrennt sind, dass ein anderes Konto derselben Installation die Tabelle sicher weiterverwenden könnte.

Das Entfernen eines Verlaufseintrags durch Aufbewahrungsregeln oder Abmeldung löscht keine hochgeladenen Cloud-Dateien. Umgekehrt beweist eine Zahl im Verlauf nicht, dass die Datei seit diesem Lauf nicht umbenannt, verschoben, gesperrt oder gelöscht wurde.

## Erwartetes Ergebnis

Der Aktivitätsverlauf erklärt den letzten Sicherungslauf mit gerätelokalen Zahlen. Über die Seiten erreichen Sie aufbewahrte ältere Läufe; der Bereich Dateien in der Cloud bestätigt wichtige Ergebnisse unabhängig davon.

## Verwandte Anleitungen

- [Mobile Sicherung überwachen](/files/mobile-backup-progress)
- [Pausierte Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

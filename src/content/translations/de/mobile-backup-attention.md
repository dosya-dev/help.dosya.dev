---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "de",
  "revision": 1,
  "title": "Hinweise zur mobilen Sicherung prüfen",
  "summary": "Deuten Sie Sicherungswarnungen, öffnen Sie die passende Abhilfe und starten Sie nach Erreichen der Versuchsgrenze neu, ohne Größenüberschreitungen oder Wartezustände zu übersehen.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts sowie apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx und gezielten Tests geprüft. Diese Neufassung ist noch nicht in der Produktionsumgebung.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Hinweise zur mobilen Sicherung",
    "fehlerhafte Sicherungselemente",
    "Fotosicherungswarnung",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
Der Tab Sicherung trennt Einrichtungs- und Regelhinweise von einzelnen Übertragungsfehlern. Wählen Sie die Abhilfe anhand des Eintragstexts; nicht jeder Eintrag ist ein Fehler oder lässt sich antippen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Abhilfegrafik zur mobilen Sicherung: Einrichtung, Fotozugriff, Sicherungsabdeckung der Ordner, Netzwerk, Pausen, Fehler und Größenlimits." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie der Warnung die passende Abhilfe für Einstellungen, Berechtigungen, Netzwerk oder fehlerhafte Elemente zu. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Tab **Sicherung** und prüfen Sie den Workspace im Kopfbereich. Bei mindestens zwei Einträgen lautet die Überschrift anfangs **N Elemente vor der ersten Sicherung**, später **Elemente mit Handlungsbedarf: N**.
2. Klären Sie zuerst **Einrichtung und Zugriff**:
   - **Sicherung einrichten** führt zur Einführung zurück.
   - **Fotozugriff erlauben** fordert die Mediatheksberechtigung an.
   - **Eingeschränkter Fotozugriff** öffnet die Geräteeinstellungen zum Erweitern der Betriebssystemauswahl.
   - **Keine Ordner ausgewählt** öffnet **Geräteordner**; aktivieren Sie mindestens eine Quelle.
   - **Auswahl für die Sicherung** fordert zur Prüfung der breiten Sicherungsabdeckung aller Ordner auf.
3. Öffnen Sie über einen Ausschlusshinweis **Geräteordner** oder **Sicherungseinstellungen**, je nach Ursache: Album, Medientyp, Startdatum oder Größenlimit.
4. Verbindungseinträge zeigen Zustände, keine fehlerhaften Elemente. **Sie sind offline** meldet **Die Sicherung wird fortgesetzt, sobald wieder eine Verbindung besteht.** **Warten auf WLAN** führt zu Einstellungen, da die Automatik im Mobilfunknetz pausiert. **WLAN aus** warnt vor mobilen Daten bei einer jetzigen manuellen Sicherung.
5. Beheben Sie bei **Automatische Sicherung pausiert** die angezeigte Speicher-, Mitgliedschafts- oder Berechtigungsursache. Warten Sie auf das Ende des aktiven Laufs und tippen Sie dann zum Wiederholen. Solange die Haupttaste noch stoppt, ist der Eintrag bewusst nicht bedienbar.
6. Tippen Sie auf die Zahl **Fehler**, um **Problemfälle** zu öffnen. Elemente erscheinen nach dem ersten erfassten Fehler. Unter 5 Versuchen bleiben sie für spätere automatische Scans geeignet; nach dem fünften Fehler gibt es keine weiteren Versuche für das Element, bis **Alle N erneut versuchen** die Versuche zurücksetzt.
7. Lesen Sie den Dateinamen, die Größe in Bytes und den letzten Fehler. Es werden höchstens die 200 neuesten Einträge geladen, die tatsächliche Gesamtzahl bleibt erhalten. Bei mehr Einträgen steht **Die 200 neuesten von N werden angezeigt.**
8. Wählen Sie **1 Element erneut versuchen** oder **Alle N erneut versuchen**. Alle Fehlereinträge des Workspace erhalten wieder null Versuche; ein Lauf startet. **Erneuter Versuch: N Elemente** bestätigt dies. **Der erneute Versuch ist nicht gelungen: <message>** heißt: Der Neustart selbst scheiterte.
9. Behandeln Sie **Durch Ihr Größenlimit übersprungen** getrennt. Mit **Größenlimit ändern** ändern Sie künftige Größenentscheidungen. Die Wiederholung setzt größenbedingt übersprungene Einträge nicht zurück.

Auch unlesbare Originale erscheinen in der Sicherungsübersicht. Auf dem iPhone nennt der Text einen iCloud-Download- oder Zugriffsfehler, auf Android den Dateizugriff. Spätere Läufe versuchen es erneut. Meldet ein Android-Element auch bei der erneuten Prüfung nach 1,5 Sekunden noch null Bytes, verbraucht es einen Versuch und landet schließlich unter Fehler, statt eine leere Cloud-Kopie hochzuladen.

Das Stoppen bricht eingereihte Vorgänge ab und leert die Liste der nach der Sicherung zu löschenden Originale. Ein laufender nativer Upload kann serverseitig noch abgeschlossen werden. Der nächste Sicherungslauf prüft Server-Dateifingerabdrücke erneut, bevor er entscheidet, ob überhaupt Bytes erneut gesendet werden müssen.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Dosya-Apps für iPhone und Android zum Öffnen der Sicherungsübersicht und der Liste fehlerhafter Elemente." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie die Abhilfe in der nativen App mit den betroffenen Mediatheks- und Hintergrundberechtigungen. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach Korrektur einer Regel oder Berechtigung verschwindet der entsprechende Hinweis bei der Neubewertung. Eine zurückgesetzte Übertragung verschwindet nach erfolgreichem Upload aus der Ansicht **Problemfälle**. Kehrt sie zurück, bleibt ihr neuester Fehler zur Diagnose oder für **Diese Fehler melden** sichtbar.

Die leere Fehlerliste meldet **Bei keinem Element ist ein Fehler aufgetreten. Alle Elemente in diesem Workspace sind entweder abgeschlossen oder warten noch.** Dabei werden bewusst durch Filter ausgeschlossene Elemente nicht gezählt; größenbedingt übersprungene Elemente werden getrennt geführt.

In der aktuellen lokalen Implementierung reiht ein höheres Limit bereits als `skipped_large` erfasste Einträge nicht neu ein; sie bleiben als Verlauf sichtbar. Für eine sofortige Kopie laden Sie das Original über Dateien hoch, nachdem Sie Workspace-Uploadlimit und Rollenberechtigung geprüft haben.

## Verwandte Anleitungen

- [Erste Fotosicherung abschließen](/files/mobile-photo-backup)
- [Bedingungen der Telefonsicherung bearbeiten](/files/mobile-backup-settings)

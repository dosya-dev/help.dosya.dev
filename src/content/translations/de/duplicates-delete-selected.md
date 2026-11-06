---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "de",
  "revision": 1,
  "title": "Gewählte Duplikatkopien löschen",
  "summary": "Wählen Sie exakte Kopien und behalten Sie die richtige Cloud-Datei. Verstehen Sie freigebbare Bytes und verschieben Sie nur zulässige Duplikate in den wiederherstellbaren Workspace-Papierkorb.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 anhand von apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts und apps/web/src/pages/files.tsx geprüft. Geprüft: genaue Beschriftungen, Erstellungsreihenfolge, 100 angezeigte Gruppen, 500 Dateien je Anfrage, Berechtigungs-/Sperrablehnungen, Teilergebnisse, wiederherstellbares Löschen, Linkwiderruf und weiter belegter Speicher. Nur lokale Repository-Nachweise. Keine Produktionsdateien gelöscht.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Gewählte Duplikate löschen",
    "Bereinigung von Dateiduplikaten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
Die Seite Duplikate gruppiert exakte Inhalte, entscheidet aber nicht, welche Kopie wichtig ist. Prüfen Sie Namen, Ordner, hochladendes Mitglied und Erstellungszeiten vor dem Verschieben. **neueste** beschreibt den jüngsten `created_at`-Wert, nicht den besten Namen, Wunschordner oder zuletzt bearbeiteten Inhalt.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Duplikatbereinigung: zu behaltende Kopie prüfen, andere auswählen, Warnung bei allen Kopien lesen und Papierkorbergebnis prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie in jeder exakten Gruppe eine zu behaltende Kopie. Prüfen Sie die Warnung bei vollständig gewählten Gruppen und ob die gewünschten Kopien aus der aktiven Liste verschwinden. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Duplikate** im richtigen Workspace. Öffnen Sie über die Ordneraktion jeder Kandidatenzeile deren übergeordneten Ordner. Bei Elementen im Stamm öffnet sie **Dateien**.
2. Wählen Sie die Kopien manuell, wenn Ordner oder Name die zu behaltende Kopie bestimmen. Wählen Sie in einer Gruppe **Alle außer der neuesten wählen**, um die zuletzt erstellte Kopie zu behalten. Die Seitenaktion gilt für alle angezeigten Gruppen.
3. Prüfen Sie erneut. **Zurücksetzen** hebt die Auswahl auf. Auch **neueste** darf markiert werden. Die automatische Wahl schützt daher nicht vor falschem Löschen.
4. Wählen Sie **_N_ in den Papierkorb verschieben**. Der Titel wiederholt die Anzahl gewählter Dateien. Die Bestätigung zeigt die freigebbaren Bytes der gewählten Gruppen.
5. Stoppen Sie bei **In _N_ Gruppen haben Sie alle Kopien ausgewählt. Keine dieser Dateien bleibt außerhalb des Papierkorbs.** Entfernen Sie je betroffener Gruppe mindestens eine Markierung, außer Sie wollen alle aktiven Kopien entfernen.
6. Wählen Sie **In Papierkorb legen**. Der Browser sendet bis zu 500 Datei-IDs je Anfrage. Größere Auswahlen werden in mehreren aufeinanderfolgenden Anfragen verarbeitet. Warten Sie vor dem Verlassen auf das Ergebnis.
7. Prüfen Sie unter **Duplikate** und **Dateien → Gelöscht**, was verschoben wurde. Die Web-Erfolgsmeldung lautet **In den Papierkorb verschoben** und nennt die gewählte Anzahl.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Exakte Duplikatgruppe in dosya mit Kontrollkästchen, newest-Markierung, Ordnerlinks und Erstellungszeiten zur Wahl der bleibenden Kopie." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Gruppenansicht liefert Hinweise für die richtige Kopiewahl. Gleiche Bytes allein bestimmen weder den nützlichen Ordner noch den Dateinamen. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Dies ist wiederherstellbares Löschen. Gewählte Zeilen verlassen normale Ordner, direkte Freigabelinks werden widerrufen und Dateien bleiben unter **Gelöscht** bis zur manuellen oder geplanten endgültigen Entfernung wiederherstellbar. Im Papierkorb belegen sie weiter Speicher. **Dadurch werden _X_ frei.** bezeichnet erst nach endgültigem Löschen freigebbare Duplikatbytes. Das Verschieben in den Papierkorb senkt die Workspace-Nutzung nicht sofort.

Der Server prüft die Rolle je Datei. **Beliebige Datei löschen** umfasst jede sichtbare Kopie, **Eigene Dateien löschen** nur Uploads des aktuellen Mitglieds. Die Seite lässt Mitglieder mit nur eigener Löschberechtigung trotzdem fremde Zeilen wählen. Ihre Erfolgsmeldung zählt die angefragten Dateien statt der laut API tatsächlich verschobenen. Prüfen Sie nach Bereinigung gemischter Uploads daher immer die Liste.

Die ganze Anfrage wird bei einer sichtbaren aktiven Datei mit eigener Sperre abgelehnt: `This file is locked and cannot be deleted`. Ein nicht entsperrter übergeordneter Ordner mit Passwortsperre meldet `This file is inside a locked folder. Unlock the folder to delete it.` Bei Ordnerbeschränkung dürfen keine IDs außerhalb des zugewiesenen Unterbaums gesendet werden. Für das Mitglied unsichtbare ausgeblendete Elemente werden ohne Meldung ausgeschlossen.

Scheitert eine spätere Anfrage mit 500 Dateien, können zuvor verarbeitete Dateien bereits im Papierkorb liegen. Die Seite zeigt **Löschen nicht möglich.** und lädt neu. Vergleichen Sie **Gelöscht** mit verbliebenen Gruppen, statt alles erneut auszuwählen. Das Wiederherstellen bringt Dateien zurück, erstellt aber widerrufene Freigabelinks nicht neu.

## Erwartetes Ergebnis

Nur durch Berechtigungs- und Schutzprüfung zugelassene Dateien landen unter **Gelöscht**. Jede gewünschte Gruppe behält mindestens eine geprüfte Kopie. Die Seite Duplikate berechnet die Summen neu. Workspace-Speicher sinkt erst nach endgültiger Entfernung.

## Weitere Anleitungen

- [Exakte Duplikate prüfen](/files/review-duplicates)
- [Gelöschte Dateien wiederherstellen](/files/restore-deleted)

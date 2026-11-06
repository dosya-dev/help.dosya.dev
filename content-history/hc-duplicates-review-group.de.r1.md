---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "de",
  "revision": 1,
  "title": "Duplikatgruppe vor der Bereinigung prüfen",
  "summary": "Prüfen Sie Name, Ordner, Größe, Alter und hochladendes Mitglied einer exakten Duplikatgruppe. Wählen Sie die zu behaltende Kopie vor jedem Verschieben in den Papierkorb.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts und apps/api/src/lib/duplicates/group.ts geprüft. Keine Produktionsdateien in den Papierkorb verschoben.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Duplikatgruppe prüfen",
    "Bereinigung von Dateiduplikaten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Eine Duplikatgruppe in dosya enthält Dateien mit gleichem Inhaltshash und gleicher Bytegröße. Prüfen Sie Ziele und geschäftliche Nutzung, bevor Sie eine Kopie zum Behalten auswählen. **neueste** beschreibt die Erstellungsreihenfolge, nicht Qualität oder Bedeutung.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Vier Schritte: Duplicates öffnen, Namen und Ordner aller Kopien vergleichen, zu behaltende Kopie wählen und Gruppe erneut prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt die vor jeder destruktiven Duplikataktion zu prüfenden Angaben. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was die Seite zählt.** Jede Gruppe enthält mindestens zwei exakte Treffer. Kopien sind nach `created_at` absteigend sortiert. Bei Gleichstand entscheidet die Datei-ID. Die freigebbare Größe ist die Dateigröße mal die Anzahl der Kopien, die nach Abzug einer Kopie verbleiben. Gruppen mit dem meisten freigebbaren Speicher stehen zuerst. Sichtbar sind höchstens 100 Gruppen, die Summen umfassen alle.

## Schritte

1. Öffnen Sie **Duplikate** im richtigen Workspace. Mitgliedschaft und `access_files` sind nötig. Bei Ordnerbeschränkung sehen Sie nur den zulässigen Unterbaum. Ausgeblendete Dateien werden vor der Gruppierung ausgeschlossen.
2. Lesen Sie den Gruppenkopf, etwa **Identische Kopien: 3**, und die freigebbare Menge. Dies ist eine Speicherschätzung, keine Löschempfehlung.
3. Vergleichen Sie je Zeile Name, Ordnerpfad, Größe, Alter, Hinweis zum hochladenden Mitglied und **neueste**. Prüfen Sie über **Übergeordneten Ordner öffnen**, wie die Kopie in der aktuellen Arbeit verwendet wird.
4. Entscheiden Sie, welche Datei-ID außerhalb des Papierkorbs bleiben soll. Eine umbenannte oder ältere Datei kann die aktive Teamkopie sein.
5. Wählen Sie nur Kopien, die ihren Ordner sicher verlassen dürfen. Bei Auswahl aller Kopien warnt dosya, dass keine aus dieser Gruppe außerhalb des Papierkorbs bleibt.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Seite Duplicates mit zwei Gruppen exakter Kopien, 53 MB freigebbar, Kontrollkästchen je Datei, Namen, Ordnerpfaden, Größen und Zeiten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt Gruppensummen und einzelne Dateiangaben zum Vergleich möglicher Kopien. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was die Prüfung nicht tut.** Beim Öffnen von Ordnern oder Markieren von Kontrollkästchen werden keine Dateien verschoben. **N in den Papierkorb verschieben** öffnet eine eigene Bestätigung: **N Dateien in den Papierkorb verschieben?** Sie erklärt die Wiederherstellbarkeit. **Zurücksetzen** hebt die Auswahl gefahrlos auf.

**Viele Ergebnisse.** Bei mehr als 100 Gruppen erscheint **Angezeigt werden die {shown} größten von {total} Gruppen. Nach dem Bereinigen rücken die übrigen nach.** Prüfen Sie die Seite danach erneut. Nehmen Sie nicht an, ausgelassene Gruppen seien verschwunden.

## Erwartetes Ergebnis

Vor der Anfrage zum Verschieben in den Papierkorb haben Sie eine Kopie zum Behalten ausgewählt und kennen die Auswirkungen jeder Auswahl auf die Ordner. Erst das Bestätigen von **N in den Papierkorb verschieben** ändert Inhalte.

## Weitere Anleitungen

- [Vollständige Duplikatbereinigung nutzen](/files/review-duplicates)
- [Versehentlich gelöschtes Duplikat zurückholen](/files/restore-deleted)

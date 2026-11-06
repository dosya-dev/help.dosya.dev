---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "de",
  "revision": 1,
  "title": "Nach exakten Duplikaten suchen",
  "summary": "Verstehen Sie Voraussetzungen der exakten Dateisuche: D1-Speichergrenze, 256 MiB je Datei, Fortschritt, Sichtbarkeit und die Bedeutung leerer Ergebnisse.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 anhand von apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts und apps/cron/wrangler.jsonc geprüft. Geprüft: ausdrückliche Aktivierung, D1-Begrenzung bei data_home=do, automatischer Zwei-Minuten-Zeitplan, Seitenabruf alle 15 Sekunden, maximal 100 Kandidaten und 384 MiB je Lauf, 256 MiB je Datei, drei Versuche, Zugriff und Sichtbarkeit, Gruppenobergrenze sowie genaue Leer-/Fehlermeldungen. Nur lokale Quellen und Tests. Produktionsplanung und Objektabrufe nicht ausgeführt.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Exakte Duplikatsuche starten",
    "Bereinigung von Dateiduplikaten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
dosya findet exakte Duplikate im Hintergrund. Das Öffnen von **Duplikate** startet keinen sofortigen Scan. Die Webseite hat keine Schaltfläche **Run scan**. Die Workspace-Einstellung muss entweder über die Workspace-Einstellungs-API mit einer Sitzung aktiviert werden, deren Rolle **Einstellungen aufrufen** und **Duplikatsuche ändern** besitzt, oder durch den Betrieb. Ausgelieferte Clients bieten diesen Schalter nicht.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Vierstufige Duplikatsuche: Workspace-Aktivierung, geplante Hashberechnung, Scanzähler und Gruppen exakter Inhalte in dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nach Aktivierung reiht dosya geeignete Dateien ein, berechnet Inhaltshashes in geplanten Teilläufen und lädt die Seite Duplikate neu, solange Arbeit aussteht. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Klären Sie mit der Workspace-Verwaltung, ob die Duplikatsuche aktiviert ist. Öffnen Sie dann **Duplikate** im richtigen Workspace. Ohne **Dateien aufrufen** in Ihrer Rolle meldet die API `You don't have access to the files page`. Die Seite zeigt `scan_enabled: false` nicht an und kann bei ausgeschalteter Suche **Keine Duplikate gefunden** anzeigen. Ein leerer Bildschirm allein bestätigt keine Aktivierung.
2. Lassen Sie Betrieb oder Support die Datenablage des Workspaces prüfen. Der geplante Scan liest Dateizeilen weiter direkt aus D1. Bei `data_home` gleich `do` aktiviert die Einstellung die Objektwarteschlange erneut. Der D1-Scan verarbeitet sie aber nicht. Automatische Hashberechnung ist für diese Dateien derzeit nicht verfügbar.
3. Achten Sie auf den Fortschritt, etwa **24 Dateien werden noch geprüft**. Solange die Anzahl ausstehender Dateien über null liegt, ruft die Webseite alle 15 Sekunden neu ab. Sie dürfen die Seite verlassen. Bei D1-Speicher läuft der Scan unabhängig nach Zeitplan.
4. Lassen Sie eine funktionierende geplante Warteschlange abarbeiten. Produktions-Cron ist alle zwei Minuten eingerichtet und fordert höchstens 100 Kandidaten je Lauf an. Ein Lauf liest maximal 384 MiB geeigneten Inhalt. Große Rückstände können mehrere Zyklen benötigen.
5. Prüfen Sie entstehende Gruppen. dosya vergleicht zuerst Dateigrößen und liest den vollständigen Dateiinhalt nur, wenn mindestens eine weitere Datei dieselbe Größe hat. Gleiche Inhaltshashes bilden eine exakte Gruppe. Namen, Dateiendungen und Ordner dürfen abweichen.
6. Prüfen Sie über die Ordneraktion jeder Zeile deren übergeordneten Ordner. Die Gruppe ist nach Erstellungszeit absteigend geordnet. Die erste Kopie trägt **neueste**.
7. Lesen Sie vor der Bereinigung die Gesamtsumme. Die Antwort enthält höchstens die 100 Gruppen mit den meisten freigebbaren Bytes. Bei mehr Gruppen erscheint **Angezeigt werden die 100 größten von _N_ Gruppen. Nach dem Bereinigen rücken die übrigen nach.** Die Gesamtsummen umfassen weiter alle Gruppen.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="dosya-Seite Duplicates mit exakten Kopiegruppen, newest-Markierungen, Ordnern, Gruppengrößen und freigebbaren Bytes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ergebnisse gruppieren bytegleiche Dateien und zeigen Ordner sowie Erstellungsreihenfolge, damit Sie die zu behaltende Kopie bewusst wählen. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Dateien über 268.435.456 Bytes (256 MiB) werden als zu groß markiert und von dieser Scanversion nicht gehasht. Eine erfolglose Hashberechnung wird höchstens dreimal versucht. **Keine Duplikate gefunden** bedeutet daher nur: Unter geeigneten sichtbaren Dateien sind derzeit keine exakten Gruppen bekannt. Es beweist keine Unterschiede bei übergroßen oder wiederholt erfolglos geprüften Dateien.

Bei einem Workspace mit `data_home = do` passt ein nicht sinkender Zähler zur bekannten Scanbegrenzung. Vorhandene Hashes können weiter Gruppen liefern. Weitere Cron-Zyklen berechnen aber keine Hashes für eingereihte Objektzeilen. Kontaktieren Sie den Support, solange ein für beide Ablagen geeigneter Scan fehlt.

Ergebnisse folgen den Zugriffsgrenzen. Bei Ordnerbeschränkung sieht ein Mitglied nur seinen Unterbaum. Unsichtbare Dateien werden vor der Gruppierung entfernt. Eine ausgeblendete Kopie erscheint weder selbst noch hinterlässt sie eine irreführende Einzeldateigruppe. Mitglieder mit **Dateien und Ordner ausblenden** sehen ausgeblendete Inhalte nach der privilegierten Sichtbarkeitsregel.

Bei einem Ladefehler erscheint **Die Duplikate ließen sich nicht laden.** mit **Wiederholen**. **Ihre Dateien werden geprüft** bedeutet, dass noch geeignete Dateien geprüft werden müssen. Ist der Zähler null, lautet der endgültige Leerzustand **Keine Duplikate gefunden** und **Jede Datei in diesem Workspace ist einzigartig. Neue Uploads werden automatisch geprüft.**

## Erwartetes Ergebnis

In einem D1-Workspace mit aktivierter Suche werden geeignete Dateien automatisch verarbeitet. Der Zähler sinkt über geplante Läufe und Gruppen gleicher Inhalte erscheinen ohne Dateiänderung. Ein Workspace mit `data_home = do` erreicht dies mit dem aktuellen Scan nicht. Die Hashberechnung liest Dateien nur aus. Dateien werden erst nach einer separaten Auswahl und dem bestätigten Verschieben in den Papierkorb gelöscht.

## Weitere Anleitungen

- [Exakte Duplikate prüfen](/files/review-duplicates)
- [Gelöschte Dateien wiederherstellen](/files/restore-deleted)

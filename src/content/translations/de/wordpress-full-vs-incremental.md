---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "de",
  "revision": 1,
  "title": "Vollständige und inkrementelle WordPress-Sicherungen verstehen",
  "summary": "Unterscheiden Sie vollständige und inkrementelle WordPress-Sicherungen. Verstehen Sie ihre Abhängigkeiten und warum ein späterer Lauf wieder vollständig sein kann.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php und apps/api/src/pages/api/wp/backups/[id]/complete.ts im Quellcode geprüft. Produktivverhalten für „Vollständige und inkrementelle WordPress-Sicherungen verstehen“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "Vollständige und inkrementelle WordPress-Sicherungen",
    "WordPress-Sicherungsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Eine vollständige Sicherung schreibt alle gewählten Datenbank- und Dateiinhalte. Eine inkrementelle Sicherung kann unveränderte Einträge früherer gespeicherter Archivvolumes nutzen und schreibt nur geänderte Daten. Sie hängt von den referenzierten Sicherungen ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen Zeilen abgeschlossener Sicherungen, neue Bytes im Vergleich zu den Wiederherstellungsdaten, den Erhalt der referenzierten Kette und die Löschsperre bei abhängigen Sicherungen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen Zeilen abgeschlossener Sicherungen, neue Bytes im Vergleich zu den Wiederherstellungsdaten, den Erhalt der referenzierten Kette und die Löschsperre bei abhängigen Sicherungen. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **dosya Backup → Backups**. Vergleichen Sie **Type**, **Contents**, **Size** und **Stored** zweier abgeschlossener Läufe.
2. Lesen Sie den Inhaltshinweis einer inkrementellen Zeile, etwa **incremental, 38 MB new**. Die Hauptgröße umfasst die Wiederherstellungsdaten, der Hinweis nur den neu geschriebenen Anteil.
3. Die erste verbundene Sicherung ist vollständig. Reine Datenbanksicherungen, rein lokale Sicherungen und Läufe ohne nutzbares vorheriges Cloud-Manifest bleiben ebenfalls vollständig.
4. Für eine inkrementelle Sicherung müssen die vorige und alle referenzierten Sicherungen weiter als hochgeladen oder verifiziert vorliegen. Das Plugin braucht ihre lokalen Archivvolumes. Die vollständige Basis muss jünger als 30 Tage sein.
5. Kann dosya frühere Sicherungen nicht auflisten, enthält die neue Zeile **dosya could not be reached to check the earlier backups, so this backup is a full one.** Auch beim Überschreiten der Referenzobergrenze startet die Kette vollständig neu.
6. Prüfen Sie vor dem Löschen einer Basis, weshalb die Aktion abgelehnt wird. Die Liste sperrt das Löschen und nennt die Anzahl abhängiger neuerer Sicherungen. Löschen Sie diese zuerst nur, wenn Sie die Kette entfernen möchten.

Sicherungsumfang und Sicherungsart sind verschieden. **Database**, **Files** und **Database + files** beschreiben Inhalte. Vollständig oder inkrementell beschreibt, ob gespeicherte Archivvolumes frühere Daten wiederverwenden.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu vollständigen und inkrementellen WordPress-Sicherungen: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu vollständigen und inkrementellen WordPress-Sicherungen: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede Zeile nennt die tatsächliche Sicherungsart und die neu gespeicherten Bytes. Eine ersatzweise vollständige Sicherung bleibt unabhängig nutzbar. Eine inkrementelle Sicherung bleibt nur wiederherstellbar, solange ihre referenzierte lokale und Cloud-Kette erhalten bleibt.

## Weitere Anleitungen

- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Sicherungsstatus prüfen](/integrations/wordpress-review-backup-status)

---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "de",
  "revision": 1,
  "title": "Einstellungen der mobilen Sicherung ändern",
  "summary": "Wählen Sie die zu sichernden Telefonmedien, erlaubte Übertragungszeiten und Ziel-Workspaces für neue Kopien. Frühere Uploads werden dabei weder verschoben noch ersetzt.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts und ihren Tests geprüft. Das Produktionsverhalten wurde nicht abgefragt; diese Fassung ist noch unveröffentlicht. Gezielte Beschriftungsprüfung am 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx nutzt common.action.startBackup (Start backup) für den manuellen Start; Verhalten unverändert.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "mobile Sicherungseinstellungen",
    "WLAN-Sicherung",
    "Videosicherung",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Die mobilen **Sicherungseinstellungen** steuern künftige Scans und Übertragungen. Sie verschieben keine Dateien im Cloud-Speicher und stellen keine vom Telefon entfernten Originale wieder her.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Sicherungseinstellungen für Medien, Datum, Größe, Netzwerk, Stromversorgung, Löschen und Ziel-Workspaces." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Legen Sie zuerst die Auswahlregeln fest und prüfen Sie dann die nächste Kopie im festgelegten Ordner Mobile Backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in der mobilen App **Einstellungen** und wählen Sie **Sicherung**, um zu **Sicherungseinstellungen** zu gelangen.
2. Lassen Sie unter **Sicherungsauswahl** **Fotos**, **Videos** oder beides aktiv. Der letzte aktive Medientyp lässt sich nicht ausschalten.
3. Öffnen Sie **Geräteordner** und wählen Sie **Alle Ordner** oder einzelne Ordner. Eine leere Einschlussliste sichert nichts.
4. Wählen Sie unter **Start ab**: **Alles in meiner Mediathek**, **Nur ab heute**, **Letzte 30 Tage** oder **Letztes Jahr**.
5. Wählen Sie unter **Große Dateien überspringen**: **Unbegrenzt**, **Dateien über 200 MB überspringen**, **Dateien über 1 GB überspringen** oder **Dateien über 5 GB überspringen**. Die Regel greift erst, wenn das Original lokal verfügbar und seine Größe in Bytes bekannt ist.
6. Stellen Sie unter **Sicherungszeitpunkt** die Schalter **Automatische Sicherung**, **Nur WLAN** und **Nur beim Aufladen** ein. Auf dem iPhone kann der native Hintergrundtransport mit **Upload bei gesperrtem Bildschirm** nach dem Aussetzen der App weiterlaufen.
7. Hat das Konto mehrere Workspaces, wählen Sie unter **Sichern in** einen oder mehrere aus. Ohne ausdrückliche Auswahl gilt der aktive Workspace. Ein Sicherungslauf verarbeitet die Ziele nacheinander.
8. Prüfen Sie **Originale nach der Sicherung löschen** sorgfältig. Nach bestätigten Uploads fragt das Betriebssystem einmal nach dem Entfernen der Originale dieses Laufs. Eine abgelehnte oder fehlgeschlagene Löschung wird nicht automatisch wiederholt. Dosya kann die Gerätekopien nicht in der App wiederherstellen.

Es gibt keine Schaltfläche zum Speichern: Jede Änderung wird sofort gespeichert. Änderungen an Medien-, Datums-, Ordner- oder Größenfiltern löschen nur noch nicht gestartete Scan-Einträge und Scan-Fortschrittsmarken. Eingereihte Übertragungen, abgeschlossene Einträge, Fehler und frühere Größenüberschreitungen bleiben verzeichnet.

Cloud-Kopien landen immer unter `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, geordnet nach dem Aufnahmemonat in der lokalen Zeitzone des Telefons. Die Sicherungseinstellungen bieten eine Workspace-Auswahl, keine freie Zielordnerwahl. Ihre Rolle muss das Hochladen von Dateien und das Erstellen fehlender Ordner in dieser Kette erlauben.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Dosya-Downloads zur Installation der iPhone- oder Android-App mit den Sicherungseinstellungen." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installieren Sie die aktuelle mobile App für die Plattform, deren Hintergrundeinstellungen Sie anpassen. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das nächste geeignete Element folgt den gespeicherten Medien-, Datums-, Größen-, Netzwerk-, Strom- und Workspace-Regeln. Nach einem Zielwechsel entstehen neue Kopien im neuen Workspace; frühere Cloud-Dateien bleiben am bisherigen Uploadort.

Scheint eine neue Regel ignoriert zu werden, warten Sie auf das Ende eingereihter Vorgänge. Nutzen Sie dann **Sicherung starten** mit einem neu geeigneten Testfoto. Probleme mit Speichergrenze, Mitgliedschaft oder Uploadberechtigung pausieren automatische Läufe, bis die Ursache behoben ist und ein manueller Wiederholungsversuch die Pause aufhebt.

Schon mit **Durch Ihr Größenlimit übersprungen** markierte Elemente bleiben in der aktuellen mobilen Implementierung historische `skipped_large`-Einträge, auch nach Erhöhung des Limits. Das neue Limit gilt für neu bewertete Elemente. Muss ein zuvor übersprungenes Original sofort kopiert werden, nutzen Sie den regulären Upload unter Dateien.

## Verwandte Anleitungen

- [Automatische Telefonkopien vorbereiten](/files/mobile-photo-backup)
- [Laufende Telefonübertragungen prüfen](/files/mobile-backup-progress)
- [Mobilfunk oder WLAN wählen](/files/mobile-backup-network)

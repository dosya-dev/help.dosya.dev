---
{
  "articleId": "hc-workspace-policy-upload-size",
  "locale": "de",
  "revision": 1,
  "title": "Maximale Upload-Dateigröße im Workspace festlegen",
  "summary": "Begrenzen Sie einzelne Upload-Dateien. Verstehen Sie die Durchsetzung in GiB über Uploadwege hinweg und testen Sie die Grenze ohne Produktionsdaten.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-upload-size",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, upload-limits.ts, lib/upload/extension-policy.ts, init-gates.ts, measured-quota.ts und deren Grenzwerttests geprüft. Keine Produktionseinstellung oder kein Produktions-Upload versucht.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "Workspace-Richtlinie zur Upload-Größe",
    "Workspace-Richtlinien durchsetzen",
    "Dateigrößenlimit für Uploads",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "58c3fe2660de6a62b62a31aee59aee8e2e4c81a9afb61972e3eee622a120e6a1"
}
---
**Maximale Upload-Dateigröße** begrenzt eine einzelne Datei im ganzen Workspace. Sie gilt unabhängig von Kontospeicher, Workspace-Gesamtgrenze, Speicher pro Mitglied, gleichzeitigen Uploads und API-Zugangsdatenlimits.

Die Anzeige nutzt GB, die Durchsetzung binäre Bytes: ein eingegebenes GB sind 1.073.741.824 Bytes. Genau an der Grenze akzeptiert diese Regel die Datei. Ein Byte darüber wird abgelehnt.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp" alt="Upload-Größe festlegen: ganzzahliges GB-Maximum eingeben und Dateien unter und über der Grenze testen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Speichern Sie **Maximale Upload-Dateigröße**. Prüfen Sie die Grenze danach mit Testdateien bekannter exakter Bytegröße. <a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen und Werte

Inhaber und Admin können das Feld ändern. Eine eigene Rolle braucht **Einstellungen aufrufen** und **Maximale Dateigröße ändern**. Mitglieder ohne Änderungsberechtigung können die geltende Upload-Grenze trotzdem vor dem Senden lesen.

Nutzen Sie für eine praktikable Richtlinie eine ganze Zahl ab 1 GB. Die API rundet speicherbezogene Felder auf ganze GB. Ein leerer Wert entfernt diese Obergrenze. Werte über dem effektiven Speicheranspruch des Inhabers sowie negative oder nicht numerische Werte werden abgelehnt. `0` setzt null Bytes und blockiert jede nicht leere Datei. Leeren Sie das Feld, wenn keine Workspace-Einzeldateigrenze gelten soll.

Vor einem fortsetzbaren Upload prüft der Server die angegebene Größe und bei Abschluss erneut die empfangenen Bytes. Zu niedrige Größenangaben umgehen die Regel nicht. Dieselbe Prüfung gilt für normale Upload-Sitzungen und gemessene Bytes bei Stapel-, Synchronisierungs- und Importwegen. Ein Client oder Protokoll kann zusätzlich enger begrenzen.

## Schritte

1. Wechseln Sie zum Ziel-Workspace und öffnen Sie **Einstellungen → Obergrenzen**.
2. Suchen Sie **Maximale Upload-Dateigröße**. Die Einheit muss **GB** sein. Verwechseln Sie es nicht mit **Speicher pro Mitglied** oder **Gesamte Workspace-Speicherobergrenze**.
3. Geben Sie den genehmigten ganzzahligen GB-Wert ein, höchstens die angezeigte effektive Tarifkapazität des Inhabers.
4. Speichern Sie mit dem Symbol neben der Zeile. Es erscheint **Limit geändert** mit **Ihre feste Obergrenze wurde gespeichert.**
5. Laden Sie **Einstellungen → Obergrenzen** neu. Dieselbe Zahl muss zurückkehren.
6. Laden Sie eine Testdatei deutlich unter der Grenze hoch. Prüfen Sie Abschluss und exakte Bytegröße.
7. Versuchen Sie eine zweite Testdatei über `configured GB × 1,073,741,824`. Der Server muss sie mit der Workspace-Größenmeldung ablehnen und darf keine abgeschlossene Datei veröffentlichen.
8. Löschen Sie die erlaubte Testdatei. Leeren Sie bei Bedarf den Papierkorb, um ihre Bytes aus der Speicherabrechnung zu lösen.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referenz der Obergrenzeneinstellungen mit maximaler Upload-Dateigröße und zeilenweiser Speicheraktion." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Einzeldateigrenze hat eine eigene Berechtigung und Speicheraktion. Eine Änderung erhöht weder Konto- noch Workspace-Gesamtkapazität. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Rückmeldungen für Mitglieder und Clients

- Vorabantworten nennen angemeldeten Workspace-Mitgliedern `max_file_size_gb`, damit Clients vor Versand warnen können.
- Über der Workspace-Regel erscheint **File exceeds the … GB size limit for this workspace**.
- Strengere Zugangsdaten können zuerst mit eigener HTTP-413-Ablehnung antworten. Beide Regeln müssen erfüllt sein.
- Auch der Multipart-Inhalt muss zur anfangs angegebenen Größe passen. Zu viel Inhalt kann **Upload body is larger than the file_size declared at init** auslösen.
- Der kleine Stapelendpunkt hat unabhängig davon 5 MiB Transportgrenze pro Datei. Er kann trotz höherem Workspace-Wert **File too large for batch** melden.

Eine Senkung ändert oder löscht keine vorhandenen Dateien oder fertigen Versionen. Die neue Grenze gilt für alle späteren Aktionen, die Bytes hinzufügen, auch für eine neue Version unter vorhandenem Dateinamen.

## Fehlerbehebung

**You don't have permission: change max file size.** Bitten Sie einen Inhaber um die Einzelberechtigung samt Einstellungszugriff oder einen befugten Admin, die Regel zu speichern.

**max_file_size_gb must be a positive number or empty.** Entfernen Sie Text und negative Werte. Nutzen Sie ganze GB oder lassen Sie das Feld ohne Workspace-Dateimaximum leer.

**max file size gb cannot exceed your plan's … GB storage limit. Upgrade your plan for more.** Senken Sie den Wert auf die genannte Tarifgrenze. Keine einzelne Datei darf den gesamten effektiven Speicheranspruch übersteigen.

**Eine vermeintlich kleinere Datei wird abgelehnt.** Prüfen Sie echte Bytes statt der gerundeten Betriebssystemanzeige. Prüfen Sie dann Zugangsdaten-, Tarif-, Workspace-, Mitglieds-, Erweiterungs- und Stapelweggrenzen.

**Die Speichermeldung fehlt.** Die UI meldet **Nicht gespeichert.** Der vorige Serverwert bleibt wirksam. Laden Sie Einstellungen neu, bevor Sie sich auf die bearbeitete Zahl verlassen.

## Erwartetes Ergebnis

Das ganze GB-Maximum bleibt nach Neuladen erhalten. Eine Testdatei unter oder genau an der Bytegrenze kann diese Regel passieren. Zu große Dateien werden vor Abschluss als Workspace-Datei abgelehnt. Die Änderung entfernt keine vorhandenen Dateien.

## Weitere Anleitungen

- [Workspace-Richtlinien festlegen](/workspaces/policies)
- [Rollen wählen](/workspaces/roles)

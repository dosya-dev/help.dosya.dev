---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Speicherzuteilung ablesen",
  "summary": "Verstehen Sie den belegten, gesamten und freien Workspace-Speicher. Trennen Sie die feste Obergrenze von der freien Kontokapazität. Eine Zuteilung reserviert keinen Speicher.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx und Speicheransichtstests geprüft. Keine Produktionsanfrage.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "Workspace-Speicherzuteilung ablesen",
    "Workspace-Speichersteuerung",
    "Workspace-Speicherkontingent",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
Die Workspace-Auswahl zeigt, wie viel Speicher im jeweiligen Workspace tatsächlich verfügbar ist. Lesen Sie **belegt**, **Gesamt** und **frei** gemeinsam. Workspace-Obergrenze und Kontospeicher des Inhabers gelten zugleich.

Eine Obergrenze reserviert keine Bytes. Der Wert **frei** entspricht dem kleineren Rest aus Workspace-Obergrenze und Inhaberkonto. Andere eigene Workspaces können diesen Rest verringern, ohne dass sich die Belegung in diesem Workspace ändert.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Workspace-Speicher lesen: belegte Bytes, angezeigte Summe, wirksamer freier Speicher und gemeinsamer Kontorest des Inhabers." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Zeile **… von … frei** zeigt verfügbare Uploadkapazität. Prüfen Sie unter Obergrenzen, ob die Gesamtsumme aus einer Workspace-Grenze stammt. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechnung der Werte

| Feld | Berechnung |
| --- | --- |
| **belegt** | Berechnete Bytes dieses Workspace, mindestens null. Papierkorbinhalt zählt bis zur endgültigen Leerung weiter. |
| **Gesamt** | Gesetzte Workspace-Obergrenze in Bytes, sonst wirksamer Kontoanspruch des Inhabers. |
| **frei** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **Obergrenze** | **Gesamte Workspace-Speicherobergrenze** × 1.073.741.824 Bytes; fehlt bei unbeschränktem Workspace. |
| **Kontobelegung** | Summe der Nutzungszähler aller Workspaces desselben Inhabers. |

Die UI formatiert binäre Einheiten: 1 MB sind 1.048.576 Bytes, 1 GB sind 1.073.741.824 Bytes und 1 TB sind 1.099.511.627.776 Bytes. Ab 1 GB wird die Anzeige gerundet. Nutzen Sie bei engen Grenzen genaue Bytegrößen.

## Schritte

1. Suchen Sie in der Workspace-Auswahl anhand des Namens und Symbols.
2. Notieren Sie **… von … frei**. Der erste Wert ist die wirksame freie Kapazität, der zweite die oben erklärte Workspace-Gesamtsumme.
3. Wechseln Sie zum Workspace und öffnen Sie **Einstellungen → Obergrenzen**, sofern Ihre Rolle **Einstellungen aufrufen** hat.
4. Lesen Sie **Gesamte Workspace-Speicherobergrenze**. Ein leeres Feld bedeutet: Die Gesamtsumme folgt dem Inhaberanspruch, nicht null Bytes.
5. Vergleichen Sie den **Rest unter der Workspace-Obergrenze** mit der übrigen Inhaberkontokapazität. Der kleinere Wert entspricht dem in der Auswahl angezeigten freien Speicher.
6. Prüfen Sie **Speicher pro Mitglied**, wenn ein Mitglied trotz freier Workspace-Kapazität blockiert wird. Für die Prüfung zählen die dem Mitglied bereits zugerechneten Bytes plus die neue Datei.
7. Prüfen Sie für Automatisierungen oder eigene Clients die API-Antwort zu den Upload-Limits. `storage_remaining_bytes` ist nur ein Hinweis: Der Kontingentcache kann bis zu 60 Sekunden alt sein. Der Server entscheidet abschließend anhand gemessener Bytes.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="dosya-Speicheraufteilung trennt Workspace-Belegung vom verbleibenden Kontoanspruch des Inhabers." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Alle eigenen Workspaces teilen sich die Kontokapazität. Eine Workspace-Obergrenze begrenzt nur Schreibaktionen in diesem Workspace. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Beispiele

Ein Konto hat 100 GB gesamt und 80 GB in eigenen Workspaces belegt. Workspace A hat 50 GB Obergrenze und 20 GB belegt. Die Grenze lässt 30 GB, das Konto aber 20 GB. A zeigt daher 20 GB frei.

Ein Konto hat 500 GB gesamt und 100 GB belegt. Workspace B hat 25 GB Obergrenze und 24 GB belegt. Das Konto lässt 400 GB, B nur 1 GB. Angezeigt wird daher 1 GB frei.

Eine 5-GB-Datei im Papierkorb senkt den Nutzungszähler nicht sofort. Erst endgültiges Leeren gibt Speicher frei. Verschieben in einen anderen eigenen Workspace kann beide Workspace-Zähler ändern, senkt aber nicht die Kontosumme.

## Unerwartete Werte klären

**Fast leerer Workspace mit wenig freiem Speicher.** Ein anderer eigener Workspace nutzt den gemeinsamen Anspruch. Prüfen Sie die eigene Belegung in der Konto-Workspace-Übersicht.

**Die Gesamtsumme ist kleiner und rund.** Eine **Gesamte Workspace-Speicherobergrenze** ist gesetzt. Ändern dürfen nur Personen mit **Einstellungen aufrufen** und **Gesamte Speicherobergrenze ändern**.

**Ein Mitglied ist trotz freier Kapazität blockiert.** Prüfen Sie **Speicher pro Mitglied**, **Maximale Upload-Dateigröße**, Dateiendungsregeln und zugangsspezifische Grenzen. Der Speicherwert betrifft nur Konto- und Workspace-Gesamtkapazität.

**Der Wert folgt der letzten Übertragung noch nicht.** Laden Sie nach Abschluss neu. Vorabwerte können bis zu 60 Sekunden zurückliegen. Vor Speichern prüft die Abschlusskontrolle tatsächlich gemessene Bytes.

## Erwartetes Ergebnis

Der freie Wert entspricht dem kleineren geltenden Rest und ist nie negativ. Vor einer Einstellungsänderung können Sie nachvollziehen, ob Workspace-Grenze, gemeinsamer Inhaberspeicher oder eine getrennte Mitglieds- oder Dateiregel den Upload begrenzt.

## Weitere Anleitungen

- [Speicherzuteilung prüfen](/workspaces/storage-allocation)
- [Speichernutzung verstehen](/uploading/storage-usage)

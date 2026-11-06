---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Datei vom Desktop lokal speichern",
  "summary": "Entsperren Sie Vault und speichern Sie eine Datei entschlüsselt an einem vertrauenswürdigen lokalen Ziel. Schützen Sie danach die Klartextkopie außerhalb von Vault.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-15 lokal anhand von apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts und apps/desktop/src/main/vault-save.ts geprüft. Keine produktive Vault-Datei entschlüsselt.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Desktop-Vault lokal speichern",
    "Vault in der Desktop-App",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Beim Speichern aus Vault wird der gewählte Eintrag auf dem Gerät entschlüsselt und als lokale Klartextkopie geschrieben. Die Vault-Verschlüsselung schützt diese Kopie nicht mehr. Wählen Sie Ziel und Aufbewahrung daher bewusst.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Vault-Datei speichern: entsperren, Download wählen, Save decrypted file bestätigen und Klartextdatei prüfen und schützen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Laden und entschlüsseln Sie einen Vault-Eintrag. Behalten Sie die entstehende unverschlüsselte lokale Kopie unter eigener Kontrolle. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie **Vault** und nutzen Sie **Vault entsperren** mit der Passphrase oder **Mit Wiederherstellungsschlüssel entsperren**. Prüfen Sie Namen und Größe des Eintrags vor dem Start. Die Desktop-App erlaubt bis zu vier laufende oder ausstehende Speichervorgänge. Bei einem weiteren Versuch kann **Zu viele Downloads laufen gleichzeitig** erscheinen.

## Schritte

1. Entsperren Sie Vault und wählen Sie den bekannten verschlüsselten Eintrag im aktiven Vault-Workspace.
2. Wählen Sie am Eintrag **Herunterladen**. Der Systemdialog **Entschlüsselte Datei speichern** öffnet sich.
3. Wählen Sie ein vertrauenswürdiges Ziel, prüfen Sie den bereinigten Ausgabenamen und bestätigen Sie. Wenn Sie hier abbrechen, beginnt die Entschlüsselung nicht.
4. Warten Sie, während der Inhalt in Klartextblöcken von 4 MiB entschlüsselt und als Datenstrom an das Desktop-Ziel geschrieben wird.
5. Prüfen Sie **Gespeichert** und die Bestätigung **Gespeichert: {path}**. Öffnen Sie die Datei und vergleichen Sie den Inhalt mit dem erwarteten Ergebnis.
6. Verschieben, verschlüsseln oder löschen Sie die Klartextkopie nach lokalen Richtlinien, wenn sie nicht mehr benötigt wird.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Referenz zum lokalen Speichern einer Desktop-Vault-Datei: dosya-Vault-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum lokalen Speichern einer Desktop-Vault-Datei: dosya-Vault-Übersicht. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Neue Ausgabedateien erhalten, soweit unterstützt, den nur für den Inhaber zugänglichen Modus `0600`. Beim Überschreiben bleiben die bisherigen Dateiberechtigungen erhalten. Bei Schreib- oder Entschlüsselungsfehlern erscheint **Download nicht möglich.** Der Schreibvorgang wird abgebrochen und die unvollständige Klartextausgabe entfernt.

Speichern löscht oder verändert den verschlüsselten Vault-Eintrag nicht. Dieses Verfahren hat keine Grenze für die Gesamtdateigröße. Jeder IPC-Dateiblock ist jedoch auf 64 MiB begrenzt.

## Erwartetes Ergebnis

Der Eintrag bleibt in Vault verschlüsselt. Am genehmigten lokalen Pfad liegt eine lesbare Klartextkopie. Die Speicherbestätigung nennt den genauen Speicherort.

Behandeln Sie die lokale Datei wie sensible Daten. Vault-Wiederherstellungsschlüssel und -Verschlüsselung schützen sie nach erfolgreicher Entschlüsselung nicht mehr.

## Weitere Anleitungen

- [Vault verstehen](/files/vault-overview)
- [Vault wiederherstellen](/files/vault-recovery)

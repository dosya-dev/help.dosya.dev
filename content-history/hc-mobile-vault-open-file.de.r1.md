---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Datei auf dem Mobilgerät öffnen",
  "summary": "Öffnen und entschlüsseln Sie Vault-Dateien mobil. Erfahren Sie, welche Formate direkt erscheinen, und beheben Sie Bereichs-, Netzwerk- oder Integritätsfehler.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts und apps/mobile/src/files/download.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "Vault-Datei mobil öffnen",
    "Vault in der mobilen App",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Vault-Dateien werden lokal entschlüsselt. Das Telefon erhält kurzlebige URLs für verschlüsselte Dateiblöcke, prüft jeden anhand seiner SHA-256-Kennung, authentifiziert ihn mit XChaCha20-Poly1305 und schreibt Klartext in den privaten Vault-Cache der App.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Mobile Vault-Datei: verschlüsselte Ordnerzeile, Blockdownload, lokale Entschlüsselung und Vorschau." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Vorschau übergibt keine Chiffretext-URLs an das Betriebssystem. dosya entschlüsselt die Datei vor der Darstellung. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Entsperren Sie **Vault**, öffnen Sie den richtigen Bereich und navigieren Sie zum Dateiordner.
- Das Konto muss weiterhin Bereichsmitglied sein und eine gültige Bereichsschlüssel-Freigabe besitzen. Gewöhnliche Workspace-Rollen steuern Vault-Lesezugriff nicht gesondert.
- Halten Sie genug Gerätespeicher für eine entschlüsselte Kopie frei. Vault-Downloads haben keine eigene App-Cache-Grenze von 1 GiB. Praktisch begrenzen freier Gerätespeicher und tatsächliche Dateigröße den Vorgang.
- Bilder und Videos erscheinen direkt. Andere Typen zeigen nach der Entschlüsselung den Namen, die bekannte Größe sowie **Speichern** und **Teilen**.

## Schritte

1. Tippen Sie im Bereichsordner auf die Dateizeile. Die Ansicht stellt zuerst sicher, dass der angeforderte Bereich offen ist.
2. Lassen Sie die Ansicht aktiv, während die Übertragungsleiste heruntergeladene Bytes zeigt. Verschlüsselte Daten werden als inhaltsabhängige Dateiblöcke mit höchstens 4 MiB Klartext je Block geladen.
3. Warten Sie auf die **Vorschau**. Bilder und Videos öffnen ihre jeweilige Vorschau. Nicht unterstützte Typen zeigen eine Dokumentkarte, statt eine Darstellung vorzutäuschen.
4. Nutzen Sie **Auf Gerät speichern** nur für eine bleibende Klartextkopie außerhalb von Vault. Bilder und Videos gehen an Fotos oder Galerie, Android-Dateien außer Medien bis 64 MiB an die Ordnerauswahl. Nur iOS-Dateien außer Medien oder größere Android-Dokumente öffnen den Teilen-Dialog. Die benachbarte Aktion **Teilen** übergibt die entschlüsselte Cache-Datei immer über diesen Dialog an eine andere App.
5. Kehren Sie danach mit Zurück oben links zur vorherigen Ansicht zurück. Mit **Sperren** in der Vault-Übersicht löschen Sie den entschlüsselten Sitzungs-Cache sofort.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Übersicht mit Lock zum Beenden der Sitzung nach dem Ansehen einer verschlüsselten Datei." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sperren bricht aktive Vault-Downloads ab und entfernt den zur Vorschau erzeugten Klartext-Cache. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Datei öffnet sich aus einem lokal entschlüsselten Cache-Pfad. Das Cloud-Objekt bleibt verschlüsselt. Beim bloßen Ansehen wird nichts exportiert, geteilt, umbenannt, bearbeitet oder gelöscht. Erneutes Öffnen in derselben entsperrten Sitzung kann die Cache-Datei nutzen.

## Fehlerbehebung

**Sie sehen „Der Bereich ließ sich nicht öffnen.“** Der angeforderte Bereich konnte vor dem Datenabruf nicht geöffnet werden. Öffnen Sie ihn über **Vault** erneut und prüfen Sie, ob die Mitgliedschaft widerrufen wurde.

**Sie sehen „Dateiname: Download nicht möglich.“** Fehler können Übertragung, Manifest-Entschlüsselung, Blockprüfung, Schreiben auf dem Gerät oder freien Speicher betreffen. Blockanfragen mit Netzwerk- oder 5xx-Fehlern werden nach 500 ms, 1,5 Sekunden und 4 Sekunden wiederholt; 4xx nicht. Beheben Sie Verbindungs- oder Speicherprobleme und öffnen Sie die Datei aus dem Ordner erneut.

**Sie sehen „Die Datei ließ sich nicht öffnen.“** Es entstand kein nutzbarer lokaler Pfad. Kehren Sie zurück, statt auf die Ladeanzeige zu warten. Entsperren Sie bei Bedarf erneut und öffnen Sie die Datei aus der Ordnerliste.

**Vault sperrt bei geöffneter Datei.** Nach fünf Minuten im Hintergrund, gezieltem Sperren, Abmelden oder Kontowechsel wechselt die App zu **Vault**, bricht laufende Downloads ab und löscht den Klartext-Cache. Nach erneutem Entsperren und Öffnen werden die verschlüsselten Blöcke neu geladen.

**Die Datei zeigt nur Namen und Größe.** Das ist der Ersatz für Formate ohne Bild- oder Videovorschau. **Speichern** exportiert an das oben beschriebene Plattformziel; **Teilen** übergibt an eine kompatible App. Beide Aktionen übertragen Klartext aus Vault heraus.

## Weitere Anleitungen

- [Vault einrichten](/files/vault-setup)
- [Vault-Mitglieder verwalten](/files/vault-member-access)

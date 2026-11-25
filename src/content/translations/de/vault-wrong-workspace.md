---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "de",
  "revision": 3,
  "title": "Vault-Bereiche des richtigen Workspaces finden",
  "summary": "Wechseln Sie in Vault mobil zum Workspace des erwarteten verschlüsselten Bereichs. Unterscheiden Sie zwischen Meine Bereiche und Für mich freigegeben und laden Sie die kontobezogene Liste sicher neu.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle lokale Produktquellen für mobilen Workspace-Kopfbereich, Vault-Bereichserkennung, Filter des aktiven Workspace, gemeinsame Bereiche, kontobezogene Speicherung und Entsperren am 2026-10-14 geprüft. Darstellung und wiederholte Texte mit vorhandenen Anweisungen und Screenshot-Thema dieser Anleitung abgeglichen. Textmigration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault im falschen Workspace",
    "Workspace für verschlüsselten Cloud-Speicher",
    "Vault-Bereich fehlt",
    "Vault-Workspace wechseln",
    "dosya Vault"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
Mobil filtert Vault **Meine Bereiche** nach dem Workspace im Kopfbereich. Ein Bereich, der einem anderen Workspace zugeordnet ist, erscheint dort erst nach dem Wechsel zu diesem Workspace. Bereiche anderer Personen stehen getrennt unter **Für mich freigegeben**.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Vault-Bereiche des richtigen Workspaces finden: Workspace-Kopfbereich für Ihre Workspaces antippen, Bereich öffnen und erwarteten Ordner oder unkritische Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie den im Vault-Kopfbereich angezeigten Workspace. Wechseln Sie den Kontext. Prüfen Sie zuerst Meine Bereiche, dann Für mich freigegeben. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie, welchem dosya-Konto der Bereich gehört oder für welches er freigegeben ist.
- Ermitteln Sie den zugeordneten gewöhnlichen dosya-Workspace.
- Halten Sie Vault-Passphrase und Offline-Wiederherstellungsschlüssel vertraulich. Solange Vault entsperrt bleibt, erfordert ein Workspace-Wechsel keine erneute Eingabe.
- Erstellen Sie keinen Ersatzbereich, nur weil der erwartete in der aktuellen Ansicht fehlt.

## Workspace-Filter in Vault wechseln

1. Öffnen Sie den Tab **Vault** und entsperren Sie Vault wie gewohnt.
2. Lesen Sie den Workspace-Namen über dem Vault-Inhalt.
3. Tippen Sie auf diesen Kopfbereich für **Ihre Workspaces**.
4. Wählen Sie den Workspace des fehlenden Bereichs. Warten Sie das Ende des Wechsels ab.
5. Suchen Sie den Namen unter **Meine Bereiche**.
6. Bei Erstellung oder Umbenennung auf einem anderen Gerät warten Sie kurz, bis der erkannte Platzhaltername durch den Namen aus den verschlüsselten Metadaten ersetzt wird.
7. Prüfen Sie bei Freigabe durch eine andere Person **Für mich freigegeben**. Gemeinsame Bereiche stehen getrennt vom aktiven Workspace-Filter **Meine Bereiche**.
8. Öffnen Sie den Bereich und prüfen Sie den erwarteten Ordner oder eine unkritische Datei.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="dosya-Vault-Wiederherstellung: Bereiche mit offline gesichertem Wiederherstellungsschlüssel entsperren." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Wiederherstellung entsperrt die Vault-Identität. Sie wählt keinen Workspace und verschiebt keinen Bereich zwischen Workspaces. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**Meine Bereiche** zeigt die dem gewählten Workspace zugeordneten Bereiche. Der erwartete Bereich öffnet seine eigenen entschlüsselten Inhalte. Ein gemeinsamer Bereich bleibt unabhängig vom aktiven Workspace unter **Für mich freigegeben**.

## Grenzen und wichtige Details

- Die Liste bekannter Bereiche wird für jedes angemeldete Konto auf dem Telefon gespeichert. Ein anderes dosya-Konto ändert die verfügbare Vault-Identität und die Liste.
- Ältere Bereiche ohne gespeicherte globale Workspace-Zuordnung können in mehreren Workspace-Kontexten erscheinen.
- **Neuer Bereich** wird dem bei Erstellung aktiven Workspace zugeordnet. Prüfen Sie vorher den Kopfbereich.
- Ein Workspace-Wechsel ändert nur den Listenfilter. Er entschlüsselt, kopiert, benennt oder verschiebt keine Dateien.

## Fehlerbehebung

**Im richtigen Workspace fehlen Bereiche.** Prüfen Sie das dosya-Konto, entsperren Sie Vault und warten Sie, bis die erste Bereichserkennung abgeschlossen ist. Nutzen Sie **Erneut versuchen** bei einem Fehler der Identitäts- oder Bereichsprüfung.

**Ein Bereich hat einen Platzhalternamen.** Lassen Sie die entsperrte Liste kurz offen. dosya ermittelt Namen im Hintergrund aus verschlüsselten Bereichsmetadaten.

**Der Bereich wurde für Sie freigegeben.** Suchen Sie unter **Für mich freigegeben**, absichtlich getrennt von **Meine Bereiche**.

**Vault verlangt Wiederherstellungsdaten.** Entsperren Sie Vault oder stellen Sie den Zugriff wieder her. Der Support kann eine verlorene Passphrase oder einen verlorenen Wiederherstellungsschlüssel nicht rekonstruieren.

## Weitere Anleitungen

- [Vault wiederherstellen](/files/vault-recovery)
- [Vault-Entsperrfehler beheben](/troubleshooting/vault-unlock)

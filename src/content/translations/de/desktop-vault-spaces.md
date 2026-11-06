---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Bereiche auf dem Desktop durchsuchen",
  "summary": "Finden Sie Vault-Bereiche zum aktiven Workspace. Unterscheiden Sie eigene und geteilte Bereiche und öffnen Sie deren verschlüsselte Ordnerbäume sicher auf dem Desktop.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts und apps/api/src/pages/api/e2ee/my-workspaces.ts geprüft. Produktivverhalten nicht getestet; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Desktop-Vault-Bereiche",
    "Vault in der Desktop-App",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Vault-Bereiche sind Ende-zu-Ende-verschlüsselte Container in der Desktop-App. Die Bereichsliste gehört zum angemeldeten Konto. **Meine Bereiche** zeigt selbst erstellte Bereiche zum aktiven Speicher-Workspace. **Mit mir geteilt** zeigt verschlüsselte Bereiche, die ein anderes dosya-Konto für Sie freigegeben hat.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Desktop-Vault: My Spaces, Shared with me, gewählter Bereich und Pfadnavigation seiner verschlüsselten Ordner." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie den richtigen Vault-Bereich, bevor Sie dessen verschlüsselter Pfadnavigation folgen. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie sich in der dosya-Desktop-App an und wählen Sie den Speicher-Workspace, dessen eigene Bereiche Sie benötigen. Vault braucht keinen separaten Tarifschalter.
- Entsperren Sie **Vault** mit Passphrase oder Wiederherstellungsschlüssel. Solange Vault gesperrt ist, bleibt die Bereichsansicht verborgen.
- Warten Sie auf den ersten Ladevorgang. Ein neu geteilter Bereich heißt zunächst möglicherweise **Geteilter Bereich**, während der Client seinen echten Namen im Hintergrund entschlüsselt.

## Schritte

1. Wählen Sie **Vault** in der Desktop-Seitenleiste. Der entsperrte Kopfbereich muss **Ende-zu-Ende-verschlüsselt** und die Schaltfläche **Sperren** zeigen.
2. Wählen Sie unter **Meine Bereiche** den zum aktiven Speicher-Workspace gehörenden Bereich. Ältere Bereiche ohne gespeicherte Workspace-Zuordnung erscheinen ebenfalls hier.
3. Unter **Mit mir geteilt** finden Sie Bereiche, die andere Mitglieder freigegeben haben. Diese bleiben bei einem Speicher-Workspace-Wechsel sichtbar, da die Freigabe zum Konto gehört.
4. Öffnen Sie eine Ordnerkarte mit **Verschlüsselter Ordner**. Nutzen Sie die Pfadnavigation oben, um zur obersten Bereichsebene oder einem früheren Ordner zurückzukehren.
5. Prüfen Sie Datei- und Ordnernamen, bevor Sie hochladen, herunterladen oder **Mitglieder** öffnen.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="dosya-Vault-Übersicht mit clientseitiger Verschlüsselung und verschlüsselter Speicherung beim Dienst." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vault verschlüsselt Dateiinhalte auf dem Gerät, bevor dosya sie speichert. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verhalten bei der Bereichsauswahl

Beim Öffnen prüft der Client das signierte Mitgliedschaftsprotokoll, entschlüsselt den Index lokal und lädt den Stammordner. Der Server liefert nur IDs von Bereichen, denen das angemeldete Konto aktuell angehört. Ein auf diesem Gerät erstellter Bereich bleibt als lokal vertrauenswürdiger Gründungsdatensatz gespeichert. Gefundene oder geteilte Bereiche werden nach dem Prinzip Vertrauen beim Erstkontakt geprüft und geöffnet.

Bei einer Ansichtsbreite von höchstens 1.000 Pixeln klappt das Bereichsmenü automatisch ein. Bei mehr Platz nutzen Sie **Einklappen** oder **Ausklappen**. Diese Einstellung bleibt nur auf diesem Computer gespeichert.

## Fehlende oder nicht zugängliche Bereiche

- **Freigegebene Bereiche nicht abrufbar.** Prüfen Sie die Internetverbindung der Desktop-Sitzung. Sperren und entsperren Sie Vault, um die Mitgliedschaftsliste erneut anzufordern.
- **Bereich nicht zugänglich.** Erstellen Sie den Bereich nicht neu. Prüfen Sie Verbindung und Mitgliedschaft und versuchen Sie es erneut. Ein neuer Bereich wäre ein anderer verschlüsselter Container.
- Nach dem Widerruf wird der Bereich für das ehemalige Mitglied nicht mehr gefunden. Bitten Sie ein Mitglied mit der nötigen Workspace-Berechtigung um erneuten Zugriff.
- Beim Kontowechsel entfernt der Client Bereichsnamen, aktiven Bereich, Mitglieder und einmalig angezeigten Wiederherstellungsschlüssel des bisherigen Kontos aus dem Arbeitsspeicher, bevor er das nächste Konto lädt.

## Erwartetes Ergebnis

Der gewählte Bereich öffnet sich auf seiner verschlüsselten obersten Ebene. Sein echter Name ersetzt vorläufige Platzhalter. Die Ansicht zeigt nur für diesen Bereich entschlüsselte Einträge. Reines Durchsuchen lädt nichts hoch, löscht nichts, benennt nichts um und ändert keine Mitgliedschaft.

## Weitere Anleitungen

- [Vault verstehen](/files/vault-overview)
- [Vault wiederherstellen](/files/vault-recovery)

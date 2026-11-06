---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Wiederherstellungsschlüssel prüfen",
  "summary": "Testen Sie den Vault-Wiederherstellungsschlüssel durch echtes mobiles Entsperren. Erkennen Sie die genaue Fehlermeldung und bewahren Sie die einzige Offline-Kopie auf.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts und packages/e2ee-core/src/keys.ts geprüft. Produktionsverhalten bei dieser Dokumentationsänderung nicht getestet. Begrenzte Quellprüfung am 2026-10-23: Entfernten RecoveryKeyCard-Verweis durch aktuelle onboarding/RecoveryKeyStep.tsx ersetzt. UnlockCard.tsx steuert Moduswahl, Feld und Absenden und leert den Wert vor jedem asynchronen Versuch. RecoveryKeyStep.tsx zeigt den Wert einmal und entfernt ihn bei Finish setup. Anweisungen unverändert. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Kein Produktionstest der Wiederherstellung.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault-Wiederherstellungsschlüssel prüfen",
    "Vault-Wiederherstellung und Diagnose",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosya bietet keine gesonderte Prüfung des Wiederherstellungsschlüssels. Entsperren Sie die vorhandene Vault-Identität mit dem gesicherten Wert. Erfolg belegt, dass sich dieselbe verschlüsselte Kontoidentität entschlüsseln lässt, mit der Ihre Bereiche verbunden sind. Die Prüfung rotiert den Wiederherstellungsschlüssel nicht und prüft keine nicht eingegebene Druckkopie.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Mobil prüfen: Wiederherstellungsschlüssel verwenden → Mit Wiederherstellungsschlüssel entsperren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die vorhandene Kontoidentität. Bewahren Sie dabei die ursprüngliche Offline-Aufzeichnung auf. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Lassen Sie den maßgeblichen Offline-Wiederherstellungsschlüssel gesichert. Erstellen Sie zur Eingabe eine vorläufige Arbeitskopie. Verschieben oder vernichten Sie nicht die einzige Kopie.
- Prüfen Sie, ob das angemeldete Konto den Wiederherstellungsschlüssel erstellt hat. Ein richtiger Wert eines anderen dosya-Kontos besteht die Prüfung nicht.
- Der erzeugte Wiederherstellungswert hat 32 zufällige Bytes und erscheint als 64 kleingeschriebene Hexadezimalzeichen. Mobil sind Leerzeichen, Zeilenumbrüche und Bindestriche zulässig.
- Stellen Sie Netzverbindung her, damit die App das verschlüsselte Schlüsselpaket Ihres Kontos abrufen kann. Wiederherstellung sendet den Wiederherstellungsschlüssel nicht an dosya und ruft keinen Passphrase-OPRF-Endpunkt auf.

## Schritte

1. Tippen Sie bei offenem Vault auf **Sperren**. Dadurch werden die aktive Sitzung und der entschlüsselte Vault-Cache geleert, ohne Clouddaten oder gespeicherte Wiederherstellungsdaten zu ändern.
2. Tippen Sie unter **Vault entsperren** auf **Wiederherstellungsschlüssel verwenden**.
3. Fügen Sie die Arbeitskopie in **Wiederherstellungsschlüssel** ein. Vergleichen Sie die erste und letzte Gruppe mit dem Offline-Original.
4. Tippen Sie auf **Mit Wiederherstellungsschlüssel entsperren**. Das Feld leert sich sofort beim Absenden, bei Erfolg wie bei einem Fehler.
5. Prüfen Sie die erwarteten Einträge unter **Meine Bereiche** und **Für mich freigegeben**. Öffnen Sie einen bekannten Bereich und Ordner. So belegen Sie, dass die wiederhergestellte Identität vorhandene Freigaben nutzen kann.
6. Sperren Sie Vault erneut. Entfernen Sie vorläufige Zwischenablage- oder Notizkopien. Behalten Sie das gesicherte Offline-Original.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="dosya-Vault-Wiederherstellung mit Wiederherstellungsschlüssel-Feld und Entsperraktion." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Erfolgreiche Wiederherstellung lädt dieselbe Identität für diese Sitzung in den Arbeitsspeicher. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Vault entsperrt. Bekannte Bereichsinhalte werden mit der vorhandenen Identität entschlüsselt. Die Prüfung ändert weder Passphrase, Wiederherstellungsdaten, öffentliches Schlüsselmaterial, Mitgliedschaft, Dateien noch Tarif. Bei späterem Passphraseverlust bleibt nur der Wiederherstellungsschlüssel.

## Fehlerbehebung

**„Mit dem Wiederherstellungsschlüssel ließ sich der Vault nicht entsperren.“** Prüfen Sie Konto und alle 64 Hexadezimalzeichen. Leerzeichen und Bindestriche entfallen automatisch. Fehlendes Halbbyte, Nicht-Hex-Zeichen, Wert eines anderen Kontos oder geänderte gespeicherte Wiederherstellungsdaten bestehen die kryptografische Prüfung nicht.

**„Verschlüsselungsstatus nicht prüfbar.“** Der Abruf des Konto-Schlüsselpakets scheiterte vor der Prüfung. Stellen Sie die Verbindung her und tippen Sie auf **Erneut versuchen**. Wählen Sie bei unbekanntem Identitätsstatus keine Einrichtung.

**Entsperren gelingt, aber ein Bereich fehlt.** Wiederherstellung stellt die Kontoidentität her, keine widerrufene Mitgliedschaft. Laden Sie die Bereichsliste neu. Lassen Sie bei gemeinsamem Bereich ein aktuelles Mitglied den Zugriff prüfen.

**„Wiederherstellungsschlüssel speichern“ ohne Sicherung geschlossen.** Die Einrichtung zeigt den erzeugten Wert einmal. Danach verwirft ihn der mobile Zustand. dosya kann ihn später weder offenlegen noch rekonstruieren. Bewahren Sie die Passphrase sicher auf. Sind beide Geheimnisse verloren, lassen sich Identität und Daten nicht wiederherstellen.

**Sie erwarten eine neue Passphrase durch Wiederherstellung.** Mobil wird nur eine Sitzung mit dem abgeleiteten Wiederherstellungsmaterial entsperrt. Die Identitätsverschlüsselung und die alte Passphrase werden nicht ersetzt.

## Weitere Anleitungen

- [Vault wiederherstellen](/files/vault-recovery)
- [Vault-Entsperrfehler beheben](/troubleshooting/vault-unlock)

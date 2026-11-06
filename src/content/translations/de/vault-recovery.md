---
{
  "articleId": "hc-vault-recovery",
  "locale": "de",
  "revision": 1,
  "title": "Zugriff auf dosya Vault wiederherstellen",
  "summary": "Entsperren Sie Vault mit dem Wiederherstellungsschlüssel bei fehlender Passphrase. Verstehen Sie die endgültigen Folgen einer Vault-Identitätslöschung.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Entsperren mit Wiederherstellungsschlüssel und endgültigen Vault-Neustart am 2026-10-12 lokal anhand aktueller Web-App und Verschlüsselungszustand geprüft. Der gezeigte Wert ist isoliert und fiktiv. Begrenzte Quellprüfung am 2026-10-23: Löschung nur eigener Identität, Freigaben und Mitgliedschaften sowie Erhalt gemeinsamer Daten in apps/api/src/pages/api/e2ee/user-keys.ts und user-keys.delete.unit.test.ts geprüft. Umfang endgültigen Zugriffsverlusts korrigiert. Kontopasswort-/TOTP-Bestätigung und ausdrückliche Ablehnung bei E-Mail-Code-2FA bestätigt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Aktion in Produktion.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "Vault wiederherstellen",
    "Wiederherstellungsschlüssel",
    "Vault-Passphrase vergessen",
    "Vault löschen",
    "verschlüsselte Identität neu einrichten",
    "nicht wiederherstellbare Dateien"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Nutzen Sie bei fehlender Vault-Passphrase den Wiederherstellungsschlüssel, um auf die verschlüsselte Identität zuzugreifen. Deren Löschung ist eine getrennte letzte Möglichkeit. Sie entzieht Ihnen endgültig den Entschlüsselungszugriff auf diese Identität. Andere Mitglieder behalten ihre Identitäten und ihren Zugriff auf gemeinsame Bereichsdaten.

## Vor dem Start

- Suchen Sie den Wiederherstellungsschlüssel im bei Einrichtung gewählten Passwortmanager oder Offline-Nachweis.
- Arbeiten Sie privat. Fügen Sie den Wert weder in Chat, E-Mail, Support-Ticket noch Bildschirmaufnahme ein.
- Halten Sie eine entsperrte Vault-Sitzung auf einem anderen vertrauten Gerät bis zum Erfolg offen.
- Behandeln Sie **Vault löschen und neu einrichten** als endgültigen Datenverlust, nicht als gewöhnliches Passwort-Zurücksetzen.

## Mit Wiederherstellungsschlüssel entsperren

1. Melden Sie sich bei dosya an und öffnen Sie **Vault**.
2. Wählen Sie in der Entsperransicht **Wiederherstellungsschlüssel nutzen**.
3. Fügen Sie den vollständigen Wiederherstellungsschlüssel ein. Leerzeichen und Bindestriche dürfen enthalten sein oder fehlen.
4. Wählen Sie **Entsperren**.
5. Öffnen Sie die benötigten Bereiche. Laden und öffnen Sie wichtige Dateien zum Test.
6. Nutzen Sie verfügbare Sicherheitsaktionen, damit Sie den Zugriff künftig behalten können. Bewahren Sie den Wiederherstellungsschlüssel sicher auf, bis der neue Zugriffsweg geprüft ist.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="dosya-Vault-Entsperren im Wiederherstellungsmodus mit Wiederherstellungsschlüssel, Entsperren und darunter endgültiger Neueinrichtung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie bei fehlender Vault-Passphrase **Wiederherstellungsschlüssel nutzen**. Die endgültige Neueinrichtung darunter ist nur für Fälle, in denen Sie die verschlüsselten Daten aufgeben können. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Einmaliger dosya-Vault-Dialog mit fiktivem Wiederherstellungsschlüssel und Sicherungshinweis für Passwortmanager oder Offline-Aufzeichnung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Wiederherstellungsschlüssel stammt aus der einmaligen Einrichtung. Das gezeigte Beispiel ist fiktiv und entsperrt keinen Vault. Geben Sie Ihren echten Wert nie weiter. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein gültiger Wiederherstellungsschlüssel entsperrt im Browser Ihre vorhandene Vault-Identität und deren verschlüsselte Bereiche. Bestätigen Sie dies, indem Sie eine bekannte Datei öffnen oder herunterladen, nicht allein anhand der entsperrten Ansicht.

## Nur bei aufgebbaren verschlüsselten Daten neu beginnen

1. Suchen Sie gründlich nach Vault-Passphrase und Wiederherstellungsschlüssel und prüfen Sie ein vertrautes Gerät mit noch entsperrter Sitzung.
2. Lesen Sie die Löschwarnung vollständig.
3. Wählen Sie **Vault löschen und neu einrichten** nur, wenn Sie den Zugriff über die alte Identität, auch auf gemeinsame Bereiche, endgültig aufgeben können. Andere Mitglieder behalten Identität und Zugriff. Ohne verbleibendes Mitglied kann niemand einen Bereich öffnen.
4. Bestätigen Sie mit Kontopasswort und der erforderlichen Bestätigung. Bei Zwei-Faktor-Authentifizierung per Authentifizierungs-App ist zusätzlich ein aktueller Code nötig. Bei E-Mail-Code-2FA ist die Löschung nicht möglich. Wechseln Sie vorher zur Authentifizierungs-App.
5. Erstellen Sie eine neue verschlüsselte Identität. Sichern Sie den neuen Wiederherstellungsschlüssel.

## Grenzen und endgültige Folgen

- dosya kann die Vault-Passphrase nicht zurücksetzen und den alten Wiederherstellungsschlüssel nicht erzeugen.
- Sind beide verloren, kann dosya-Support alte verschlüsselte Dateien nicht wiederherstellen.
- Die Identitätslöschung entschlüsselt oder migriert keine alten Dateien. Sie löscht Ihr Identitätsschlüsselpaket, Ihre Freigaben und Bereichsmitgliedschaften. Mit der gelöschten Identität können Sie nicht mehr auf diese Dateien zugreifen. Identitäten anderer Mitglieder und gemeinsame Bereichsdaten bleiben erhalten. Lokal gespeicherte Kopien bleiben unverändert.
- Kontopasswort und E-Mail zum Zurücksetzen des Passworts entschlüsseln keine Vault-Daten.
- Entfernte Leerzeichen oder Bindestriche normalisieren den kopierten Wert. Fehlende oder geänderte Zeichen lassen sich nicht rekonstruieren.

## Fehlerbehebung

**Wiederherstellungsschlüssel wird abgelehnt.** Kopieren Sie erneut aus der sicheren Originalaufzeichnung. Entfernen Sie äußere Leerzeichen, prüfen Sie Anfang und Ende. Nutzen Sie keinen Wert eines anderen Kontos oder einer anderen Identität.

**Auf einem anderen Gerät ist eine Sitzung entsperrt.** Halten Sie sie offen. Laden Sie aus dieser vertrauten Sitzung wichtige Dateien herunter, bevor Sie etwas ändern oder löschen.

**Die Zwei-Faktor-Authentifizierung blockiert die Löschung.** Stellen Sie zuerst den Zwei-Faktor-Zugriff auf Ihr Konto wieder her. Das stellt die Vault-Passphrase nicht wieder her, kann aber für die Löschautorisierung nötig sein.

**Passphrase und Wiederherstellungsschlüssel fehlen.** Prüfen Sie Sicherungen und den Passwortmanager-Verlauf, bevor Sie die Löschoption wählen. Support kann die Verschlüsselung weder umgehen noch alte Dateien danach wiederherstellen.

## Weitere Anleitungen

- [dosya Vault einrichten und entsperren](/files/vault-setup)
- [dosya Vault verstehen](/files/vault-overview)
- [Verschlüsselte Vault-Dateien hoch- und herunterladen](/files/vault-files)
- [dosya-Kontopasswort zurücksetzen](/account/reset-password)

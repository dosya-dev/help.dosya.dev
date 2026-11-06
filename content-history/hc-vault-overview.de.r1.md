---
{
  "articleId": "hc-vault-overview",
  "locale": "de",
  "revision": 1,
  "title": "dosya Vault verstehen",
  "summary": "Verstehen Sie Vault-Schutz, Verschlüsselung im Browser und Bereiche. Erfahren Sie, wann gewöhnliche Dateien oder Freigabelinks mit Passwort besser passen.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Vault-Einrichtung, Entsperren, Bereiche, Upload, Download und Sperren am 2026-10-12 anhand aktueller lokaler Web-/API-Quellen geprüft. Screenshots verwenden isolierte repräsentative Daten. Begrenzte Quellprüfung am 2026-10-23: Navigation verschlüsselter Ordner, Uploads mit currentFolderId und Drop-Filter in apps/web/src/components/e2ee/encrypted-browser.tsx sowie ordnerbezogene Zustandsmethoden in apps/web/src/stores/e2ee.ts geprüft. Browsen vorhandener Ordner vom nicht unterstützten Ordnerbaumimport getrennt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Aktion in Produktion.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault",
    "Ende-zu-Ende-Verschlüsselung",
    "verschlüsselte Dateien",
    "verschlüsselter Bereich",
    "clientseitige Verschlüsselung",
    "Vault sperren"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
dosya Vault ist eine separate Ablage für Ende-zu-Ende-verschlüsselte Dateien. Der Browser verschlüsselt vor Verlassen des Geräts. dosya speichert Chiffretext. Entsperren Sie lokal mit Vault-Passphrase oder Wiederherstellungsschlüssel.

## Vor dem Start

- Entscheiden Sie, ob die Datei Vault-Schutz oder Zusammenarbeit im gewöhnlichen Speicher braucht.
- Nutzen Sie einen aktuellen Browser auf einem vertrauten Gerät.
- Wählen Sie vor Einrichtung einen sicheren Speicherort für den Wiederherstellungsschlüssel. dosya zeigt ihn einmal.
- Kontopasswort und Vault-Passphrase sichern Verschiedenes.

## Passende Speicherart wählen

1. Nutzen Sie **gewöhnliche Dateien** für den normalen Dateibrowser und übliche Freigabewege.
2. Nutzen Sie einen **Freigabelink mit Passwort**, wenn ein Empfänger eine passwortgesicherte URL braucht. Die gespeicherte Datei wird dadurch nicht zur Vault-Datei.
3. Nutzen Sie **Vault** für Verschlüsselung im Browser, wenn Sie eine separate Passphrase und einen Wiederherstellungsschlüssel verwalten können.
4. Wählen oder erstellen Sie in Vault einen **Bereich**. Eigene Bereiche stehen unter **Meine Bereiche**, von anderen Mitgliedern freigegebene verschlüsselte Bereiche unter **Mit mir geteilt**.
5. Sperren Sie Vault zum Abschluss, besonders auf gemeinsamem Gerät. Dadurch wird die aktive Vault-Sitzung im Arbeitsspeicher geleert.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="dosya-Vault-Einrichtung: separate Verschlüsselungspassphrase und Bestätigung vor Erstellung der verschlüsselten Identität." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault beginnt mit einer eigenen Passphrase. Sind Passphrase und Wiederherstellungsschlüssel verloren, lassen sich die verschlüsselten Dateien nicht wiederherstellen. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Entsperrter dosya Vault mit eigenen und gemeinsamen Bereichen, Ende-zu-Ende-Verschlüsselung, Upload-Aktion und verschlüsselten Dateien." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Entsperrter Vault ordnet verschlüsselte Dateien in Bereiche. Datei- und Bereichsnamen im Screenshot sind isolierte Beispiele. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Entsperren zeigt Vault Ihre verfügbaren Bereiche und die darin verschlüsselten Dateien. Upload-Verschlüsselung und Download-Entschlüsselung erfolgen im Browser. Nach dem Sperren oder Ende der Sitzung müssen Sie zum Lesen erneut entsperren.

## Grenzen und Sicherheitsumfang

- dosya kann vergessene Vault-Passphrasen nicht zurücksetzen und verlorene Wiederherstellungsschlüssel nicht rekonstruieren.
- Der Browser öffnet vorhandene verschlüsselte Ordner und lädt einzelne Dateien in den aktuellen Ordner hoch. Der Import eines Ordnerbaums wird nicht unterstützt: Ein abgelegter Ordner wird weder als Hierarchie angelegt noch samt Unterinhalten hochgeladen. Nur daneben abgelegte Einzeldateien gelangen in den aktuellen verschlüsselten Ordner.
- Gewöhnliche Freigabelinks und deren Passwörter sind vom Vault-Zugriff getrennt. Sie entschlüsseln keine Vault-Datei.
- Wer Ihren Wiederherstellungsschlüssel hat, kann Ihre Vault-Identität entsperren. Bewahren Sie ihn als besonders wertvolles Geheimnis auf.
- Ende-zu-Ende-Verschlüsselung sichert Dateiinhalte in Vault. Gerät, Browsersitzung und Konto müssen Sie weiterhin sichern.

## Fehlerbehebung

**Vault verlangt ein anderes Passwort.** Geben Sie die bei Einrichtung gewählte Vault-Passphrase ein, nicht das Kontopasswort.

**Ein abgelegter Ordner fehlt.** Der Browser importiert keine Ordnerbäume. Laden Sie benötigte Einzeldateien direkt in den gewünschten Bereich oder vorhandenen verschlüsselten Ordner hoch. Nehmen Sie nicht an, seine Unterinhalte seien hochgeladen.

**Ein Teammitglied kann den normalen Freigabelink zur Vault-Datei nicht öffnen.** Vault nutzt Mitgliedschaften verschlüsselter Bereiche. Fügen Sie das Mitglied über den Vault-Zugriffsweg hinzu, statt einen normalen Freigabelink zu senden.

**Dateien fehlen nach Sperren.** Entsperren Sie Vault erneut. Sperren entfernt die lokale Sitzung, löscht aber weder verschlüsselten Bereich noch Dateien.

## Weitere Anleitungen

- [dosya Vault einrichten und entsperren](/files/vault-setup)
- [Verschlüsselte Vault-Dateien hoch- und herunterladen](/files/vault-files)
- [Vault-Zugriff wiederherstellen](/files/vault-recovery)
- [Freigabelink mit Passwort sichern](/sharing/password-link)

---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "de",
  "revision": 1,
  "title": "Vault in der Desktop-App entsperren",
  "summary": "Entsperren Sie Vault per Passphrase oder 32-Byte-Wiederherstellungsschlüssel. Verstehen Sie die lokale Schlüsselverarbeitung und vermeiden Sie endgültiges Löschen und erneutes Einrichten.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts und apps/api/src/pages/api/e2ee/oprf-evaluate.ts geprüft. Produktivverhalten nicht getestet; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Desktop-Vault entsperren",
    "Vault in der Desktop-App",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Entsperren stellt die Verschlüsselungssitzung auf diesem Computer wieder her. dosya erhält nie die rohe Passphrase. Der Client verblendet sie für einen verifizierten OPRF-Austausch, führt Argon2id lokal aus und entschlüsselt die privaten Identitätsschlüssel nur im Arbeitsspeicher.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Vault auf dem Desktop entsperren: Passphrase, Wiederherstellungsschlüssel und entsperrte Ansicht verschlüsselter Bereiche." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die Vault-Passphrase oder den bei der Einrichtung einmalig angezeigten und gesicherten Wiederherstellungsschlüssel. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie sich am richtigen dosya-Konto an. Halten Sie die Internetverbindung für Identitätsdatensatz und Passphrasenhärtung aufrecht.
- Nutzen Sie die Vault-Passphrase, die nicht zwingend dem Kontopasswort entspricht. Das Kontopasswort wird nur für **Vault löschen und neu einrichten** benötigt.
- Ist die Passphrase nicht verfügbar, suchen Sie den bei der Einrichtung einmalig als 64 Hexadezimalzeichen angezeigten 32-Byte-Wiederherstellungsschlüssel. Beim Speichern eingefügte Leerzeichen, Bindestriche und Zeilenumbrüche werden ignoriert.

## Schritte

1. Öffnen Sie **Vault** in der Desktop-Seitenleiste. Warten Sie auf die Prüfung, ob dieses Konto bereits eine verschlüsselte Identität hat.
2. Geben Sie unter **Vault entsperren** Ihre Passphrase in das Feld **Ihre Vault-Passphrase** ein und wählen Sie **Entsperren**. Während der lokalen Schlüsselableitung zeigt die Schaltfläche **Entsperren…**.
3. Wählen Sie zur Wiederherstellung **Wiederherstellungsschlüssel verwenden**, fügen Sie den Wert unter **Wiederherstellungsschlüssel** ein und wählen Sie **Entsperren**. Mit **Passphrase verwenden** wechseln Sie zurück.
4. Prüfen Sie in der geöffneten Vault-Ansicht die Kopfzeile **Ende-zu-Ende-verschlüsselt** und ob die Bereiche geladen werden.
5. Wählen Sie **Sperren**, wenn Sie den Computer verlassen. Sperren entfernt aktive Sitzung, offenen Bereich, Ordnereinträge und Mitgliederliste aus dem App-Arbeitsspeicher.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Sicherheitsübersicht: verschlüsseltes Identitätsmaterial auf dem Server und lokal geöffnete Schlüssel." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Dienst speichert verschlüsseltes Identitätsmaterial. Entsperrte private Schlüssel bleiben im Verschlüsselungsmodul der Desktop-App. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler und Wartezeiten

- **Verschlüsselungsstatus nicht prüfbar.** lässt den Identitätsstatus unbekannt und bietet **Wiederholen**. Nutzen Sie nicht die Neueinrichtung als Umweg. Neue Identitätsschlüssel würden bestehende verschlüsselte Daten unzugänglich machen.
- Eine falsche Passphrase ergibt **Passphrase falsch oder keine Identität gefunden.** Ein falscher Wiederherstellungsschlüssel ergibt **Der Wiederherstellungsschlüssel konnte Vault nicht entsperren.** Die Meldungen verraten bewusst keine kryptografischen Interna.
- **Entsperren per Wiederherstellungsschlüssel ist in dieser Version noch nicht verfügbar. Versuchen Sie es nach dem nächsten Update erneut.** Aktualisieren Sie die Desktop-App vor dem nächsten Wiederherstellungsversuch.
- Der authentifizierte OPRF-Endpunkt begrenzt je Konto und Isolat im gleitenden Zeitfenster auf 10 Auswertungen in 3.600 Sekunden. Das ist kein global verteilter Zähler. Bei **Too many requests** raten Sie nicht weiter. Beachten Sie **Retry-After** oder **X-RateLimit-Reset** oder nutzen Sie den gesicherten Wiederherstellungsschlüssel.

## Zurücksetzen als letzter Ausweg

Nutzen Sie **Vault löschen und neu einrichten** nur, wenn beide Entsperrmethoden endgültig verloren sind. Der Dialog verlangt das dosya-**Kontopasswort** und die Bestätigung **Mir ist bewusst, dass meine verschlüsselten Dateien danach nicht wiederherstellbar sind.** Bei Zwei-Faktor-Authentifizierung per App ist zusätzlich ein **Bestätigungscode** nötig. Das Feld akzeptiert bis zu 10 Zeichen ohne Leerzeichen, obwohl der Platzhalter **6-stelliger Code** lautet. Zwei-Faktor-Authentifizierung per E-Mail-Code unterstützt diese erneute Authentifizierung in einer Anfrage nicht. Es erscheint **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**

**Meinen Vault löschen** löscht Vault-Identität, verschlüsselte Bereichsschlüssel-Freigaben und Mitgliedschaftszeilen dieses Kontos. Workspace-Kopfdatensätze, Ordnerindizes, Manifeste, verschlüsselte Dateiblöcke und das Mitgliedschaftsprotokoll bleiben bewusst erhalten, damit andere Mitglieder eines geteilten Bereichs ihre Daten behalten. Der alte Chiffretext ist für dieses Konto endgültig unlesbar. Eine Neueinrichtung erzeugt andere Schlüssel und stellt den früheren Zugriff nicht wieder her.

## Erwartetes Ergebnis

Eine gültige Passphrase oder ein gültiger Wiederherstellungsschlüssel entsperrt die Sitzung. Nur Bereiche, deren Schlüssel das Konto öffnen kann, werden zugänglich. Bei erfolglosen Versuchen bleibt Vault gesperrt. Das Löschen der Identität ist hier der einzige unumkehrbare Schritt und gehört nie zur normalen Fehlerbehebung.

## Weitere Anleitungen

- [Vault verstehen](/files/vault-overview)
- [Vault wiederherstellen](/files/vault-recovery)

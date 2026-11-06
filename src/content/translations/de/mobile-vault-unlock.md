---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "de",
  "revision": 1,
  "title": "Vault auf dem Mobilgerät entsperren",
  "summary": "Entsperren Sie Vault mit Passphrase oder Wiederherstellungsschlüssel. Beachten Sie die Sperre nach fünf Minuten im Hintergrund und beheben Sie Entsperrfehler.",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, apps/mobile/src/vault/backend.ts und apps/api/src/pages/api/e2ee/oprf-evaluate.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "Vault mobil entsperren",
    "Vault in der mobilen App",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
Vault wird auf jedem Telefon lokal entsperrt. Ihre Passphrase wird kryptografisch gehärtet und zum Entschlüsseln Ihrer verschlüsselten Identität genutzt. dosya erhält die Passphrase nicht und hält keinen Ersatz bereit. Sie müssen im Konto der Vault-Identität angemeldet sein. Mobil prüft die Entsperraktion weder Tarif noch Workspace-Rolle gesondert.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Mobile Vault-Entsperransicht mit Passphrase-Feld, Unlock und Use recovery key." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Vault-Sperransicht akzeptiert jeweils ein Geheimnis und leert das Feld nach jedem Versuch. <a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie einen veröffentlichten dosya-Mobilbuild mit nativer Vault-Laufzeit. Expo Go enthält das nötige native Kryptografiemodul nicht.
- Prüfen Sie das angemeldete Konto. Vault-Identitäten und Bereichsmitgliedschaften gehören zum Konto, nicht nur zum gewählten Speicher-Workspace.
- Halten Sie die genaue Passphrase oder den bei der Einrichtung erzeugten 64-stelligen hexadezimalen Wiederherstellungsschlüssel in Kleinbuchstaben bereit. Leerzeichen, Zeilenumbrüche und Bindestriche werden beim Einfügen ignoriert.
- Bleiben Sie online. Das Entsperren mit Passphrase benötigt das gespeicherte Schlüsselpaket, den öffentlichen OPRF-Schlüssel und eine authentifizierte OPRF-Auswertung. Beim Entsperren mit Wiederherstellungsschlüssel wird das Schlüsselpaket geladen, die OPRF-Anfrage jedoch übersprungen.

## Schritte

1. Öffnen Sie den Tab **Vault** und warten Sie auf die Prüfung der Vault-Identität des Kontos.
2. Geben Sie unter **Vault entsperren** den Wert in **Passphrase** ein und wählen Sie **Entsperren**. Bei leerem Feld oder laufendem Versuch ist die Schaltfläche deaktiviert.
3. Fehlt die Passphrase, wählen Sie **Wiederherstellungsschlüssel verwenden**, fügen Sie den gespeicherten Wiederherstellungsschlüssel in **Wiederherstellungsschlüssel** ein und wählen Sie **Mit Wiederherstellungsschlüssel entsperren**. Mit **Passphrase verwenden** wechseln Sie zurück.
4. Prüfen Sie nach dem Entsperren **Meine Bereiche**. Fremdfreigaben stehen separat unter **Für mich freigegeben**.
5. Nutzen Sie zum gezielten Sperren die Zeile **Sperren** in der Vault-Ansicht. Nach fünf Minuten im Hintergrund sperrt die App Vault ebenfalls. Beim Zurückkehren müssen Sie erneut lokal entsperren.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Entsperrte Vault-Übersicht mit My Spaces, Shared with me, New Space und Lock." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Eine entsperrte Sitzung zeigt die Bereichslisten und die ausdrückliche Sperraktion. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Telefon hält die entschlüsselte Identität nur für die aktive Vault-Sitzung und kann dem Konto zugewiesene Bereiche öffnen. Das Entsperren exportiert keine Klartextdatei und ändert weder Workspace, Mitglied, Tarif noch Cloud-Objekt.

## Fehlerbehebung

**Sie sehen „Verschlüsselungsstatus nicht prüfbar.“** Die Identitätsabfrage wurde nicht abgeschlossen. Prüfen Sie die Verbindung und wählen Sie **Erneut versuchen**. Starten Sie keine Einrichtung: Eine nicht verfügbare Prüfung beweist nicht, dass das Konto keinen Vault hat.

**Sie sehen „Entsperren nicht möglich. Prüfen Sie die Passphrase und versuchen Sie es erneut.“** Geben Sie die ursprüngliche Passphrase erneut ein. Das Feld wurde direkt nach dem letzten Antippen der Schaltfläche geleert. Pro aktuellem API-Isolat sind je Person und Stunde 10 Passphrase-Auswertungen erlaubt; es gibt keinen global gemeinsamen Zähler. Mobil erscheint bei jedem Fehler, auch HTTP 429, derselbe Satz. `Retry-After` und Rücksetzzeit werden nicht angezeigt. Beenden Sie wiederholte Versuche und versuchen Sie es später, statt auf einen App-Countdown zu warten.

**Sie sehen „Mit dem Wiederherstellungsschlüssel ließ sich der Vault nicht entsperren.“** Prüfen Sie die Kontozuordnung und jedes kopierte Hexadezimalzeichen. Leerzeichen und Bindestriche stören nicht. Fehlende oder geänderte Zeichen lassen sich nicht wiederherstellen.

**Die App sperrt beim Lesen oder Herunterladen.** Fünf Minuten im Hintergrund beenden die Vault-Sitzung, brechen aktive Vault-Downloads ab, leeren Übertragungszeilen und löschen den entschlüsselten Vault-Cache. Entsperren Sie Vault erneut und öffnen Sie die Datei wieder. Die verschlüsselte Cloud-Kopie bleibt erhalten.

## Weitere Anleitungen

- [Vault einrichten](/files/vault-setup)
- [Vault-Mitglieder verwalten](/files/vault-member-access)

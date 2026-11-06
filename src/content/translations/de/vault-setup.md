---
{
  "articleId": "hc-vault-setup",
  "locale": "de",
  "revision": 1,
  "title": "dosya Vault einrichten und entsperren",
  "summary": "Erstellen Sie die verschlüsselte Vault-Identität und sichern Sie den einmal angezeigten Wiederherstellungsschlüssel. Sperren und entsperren Sie Vault bei späteren Besuchen.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Erste Vault-Identitätseinrichtung, einmaligen Wiederherstellungsdialog, Passphrase-Entsperren und manuelles Sperren am 2026-10-12 lokal geprüft. Der gezeigte Wiederherstellungsschlüssel ist ein isoliertes fiktives Beispiel. Begrenzte Quellprüfung am 2026-10-23: apps/web/src/components/e2ee/unlock-gate.tsx zeigt SetupCard automatisch bei hasIdentity false. Set up encryption ist der CardTitle. Absenden nutzt common.action.setUp unter beiden Passphrasefeldern. Überschrifts-/Aktionsunterscheidung im englischen und türkischen Webkatalog bestätigt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Einrichtung in Produktion.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "Vault einrichten",
    "Vault-Passphrase",
    "Wiederherstellungsschlüssel",
    "Vault entsperren",
    "Vault sperren",
    "verschlüsselte Identität"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
Die Einrichtung erstellt Ihre verschlüsselte Identität für Vault-Bereiche. Sie brauchen dafür eine eigene Passphrase. Dabei entsteht ein Wiederherstellungsschlüssel, der nur einmal bei der Einrichtung erscheint.

## Vor dem Start

- Nutzen Sie ein vertrautes Gerät und eine private Browsersitzung.
- Bereiten Sie Passwortmanager oder sicheren Offline-Speicherort für den Wiederherstellungsschlüssel vor.
- Wählen Sie eine eigene Vault-Passphrase, die Sie aufbewahren können. Das Kontopasswort ersetzt sie nicht.
- Beenden Sie die Einrichtung ohne Bildschirmfreigabe oder Aufnahme des Wiederherstellungsdialogs.

## Vault-Identität erstellen

1. Melden Sie sich bei dosya an und öffnen Sie **Vault**.
2. Warten Sie bei erster Nutzung die Identitätsprüfung ab. Das Formular erscheint automatisch unter **Verschlüsselung einrichten**. Das ist eine Überschrift, keine Schaltfläche.
3. Geben Sie eine starke Vault-Passphrase und dieselbe Bestätigung ein.
4. Lesen Sie die Wiederherstellungswarnung. Wählen Sie **Einrichten** unter den Passphrasefeldern.
5. Kopieren Sie bei **Wiederherstellungsschlüssel speichern** den ganzen Wiederherstellungsschlüssel in den Passwortmanager oder sichere Offline-Aufzeichnung.
6. Prüfen Sie die Vollständigkeit, bevor Sie **Ich habe ihn gespeichert** wählen. Die Einrichtung zeigt den Wert nicht erneut.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Erste dosya-Vault-Einrichtung mit neuer Passphrase, identischer Bestätigung und Wiederherstellungswarnung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie eine eigene Vault-Passphrase. dosya kann sie nicht zurücksetzen und bei zusätzlich verlorenem Wiederherstellungsschlüssel keine verschlüsselten Dateien wiederherstellen. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Einmaliger dosya-Dialog Wiederherstellungsschlüssel speichern mit fiktivem Wert, Sicherungshinweis und Bestätigung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sichern Sie den Wiederherstellungsschlüssel vor dem Schließen des einmaligen Dialogs. Der Screenshot-Wert ist fiktiv und entsperrt keinen Vault. Veröffentlichen oder versenden Sie nie den echten Wert. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vault später entsperren und sperren

1. Öffnen Sie angemeldet **Vault**.
2. Geben Sie die Vault-Passphrase ein und wählen Sie **Entsperren**.
3. Arbeiten Sie im benötigten Bereich.
4. Sperren Sie Vault abschließend. Dadurch wird die aktive Vault-Sitzung im Arbeitsspeicher geleert.
5. Geben Sie beim nächsten Zugriff die Passphrase erneut ein.

## Erwartetes Ergebnis

Nach der Einrichtung oder dem Entsperren zeigt Vault **Meine Bereiche** und verfügbare Bereiche unter **Mit mir geteilt**. Nach dem Sperren kehrt Vault zur Entsperransicht zurück, ohne verschlüsselte Daten zu löschen.

## Grenzen und Vorsichtshinweise

- Der Wiederherstellungsschlüssel erscheint einmal. Späteres „erneut zeigen“ bietet dosya nicht.
- Bei Verlust von Vault-Passphrase und Wiederherstellungsschlüssel sind vorhandene verschlüsselte Dateien unlesbar.
- Browser-Autovervollständigung unterscheidet Kontopasswort und Vault-Passphrase womöglich nicht. Prüfen Sie vor Absenden.
- Aktives Schlüsselmaterial liegt nur während der entsperrten Browsersitzung vor. Sperren Sie Vault vor fremder Gerätenutzung.

## Fehlerbehebung

**Passphrasefelder stimmen nicht überein.** Geben Sie beide sorgfältig erneut ein. Prüfen Sie Tastaturbelegung, Groß-/Kleinschreibung und Passwortmanager-Vorschläge.

**Gesicherter Wiederherstellungsschlüssel wirkt unvollständig.** Schließen Sie den einmaligen Dialog nicht. Kopieren Sie erneut und prüfen Sie Anfang und Ende am sicheren Ziel.

**Passphrase entsperrt nicht.** Prüfen Sie, ob es die Vault-Passphrase ist, nicht das dosya-Anmeldepasswort. Wechseln Sie bei Verlust zum Entsperren mit Wiederherstellungsschlüssel.

**Vault sperrt nach Neuladen oder neuer Sitzung.** Entsperren Sie erneut. Normale Browserablage hält kein wiederverwendbares geheimes Schlüsselmaterial vor.

## Weitere Anleitungen

- [dosya Vault verstehen](/files/vault-overview)
- [Verschlüsselte Vault-Dateien hoch- und herunterladen](/files/vault-files)
- [Vault-Zugriff wiederherstellen](/files/vault-recovery)
- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)

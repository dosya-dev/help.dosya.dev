---
{
  "articleId": "hc-vault-unlock-troubleshooting",
  "locale": "de",
  "revision": 1,
  "title": "Vault lässt sich nicht entsperren: Ursachen prüfen",
  "summary": "Prüfen Sie Fehler bei Verschlüsselungsstatus, Passphrase und Wiederherstellungsschlüssel, ohne Geheimnisse offenzulegen oder Vault versehentlich zu löschen.",
  "category": "troubleshooting",
  "articleSlug": "vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Statusprüfung der Vault-Identität, allgemeine Passphrase-Fehler, Wiederherstellungsschlüssel-Fehler und Schutz vor versehentlichem endgültigem Neustart am 2026-10-12 lokal anhand aktueller Web-App und Zustand geprüft. Screenshot ohne echtes Geheimnis. Begrenzte Quellprüfung am 2026-10-23: Löschung nur eigener Identität, Freigaben und Mitgliedschaften sowie Erhalt gemeinsamer Daten in apps/api/src/pages/api/e2ee/user-keys.ts und user-keys.delete.unit.test.ts geprüft. Umfang endgültigen Zugriffsverlusts korrigiert. Kontopasswort-/TOTP-Bestätigung und ausdrückliche Ablehnung bei E-Mail-Code-2FA bestätigt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Aktion in Produktion.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Vault lässt sich nicht entsperren",
    "falsche Vault-Passphrase",
    "Wiederherstellungsschlüssel abgelehnt",
    "Fehler beim Verschlüsselungsstatus",
    "Vault-Fehlerbehebung",
    "Warnung vor Vault-Löschung"
  ],
  "sourceRevision": 2,
  "sourceHash": "1b55c18384e87f6f99519802c3f64d35a8d178948c41e7bc8870c96dd56cc133"
}
---
Entsperrfehler betreffen meist eine von drei Stufen: dosya kann die Existenz der verschlüsselten Identität nicht prüfen, die Vault-Passphrase wird abgelehnt oder der Wiederherstellungsschlüssel wird abgelehnt. Bestimmen Sie zuerst die Stufe, bevor Sie etwas ändern.

## Vor dem Start

- Halten Sie jede bereits entsperrte Vault-Sitzung auf einem vertrauten Gerät offen.
- Senden Sie weder Passphrase noch Wiederherstellungsschlüssel an Support. Geben Sie sie nur im Vault-Entsperrformular ein.
- Prüfen Sie Tastaturlayout, Feststelltaste und Passwortmanager-Auswahl.
- Behandeln Sie **Vault löschen und neu einrichten** als endgültigen Datenverlust.
- Klären Sie einen unklaren Dienst- oder Verbindungsstatus, bevor Sie Geheimnisse wiederholt testen.

## Fehler eingrenzen und beheben

1. Öffnen Sie **Vault**. Lesen Sie Kartentitel und Fehlermeldung genau.
2. Bei **Verschlüsselungsstatus nicht prüfbar.** prüfen Sie die Verbindung und wählen **Wiederholen**. Erstellen Sie keine neue Identität. Die App weiß noch nicht, ob die vorhandene existiert.
3. Bei **Vault entsperren** geben Sie die eigene Vault-Passphrase ein. Ihr dosya-Kontopasswort ist ein anderes Zugangsmittel.
4. Bei Ablehnung prüfen Sie Tastaturlayout und automatisches Ausfüllen. Tippen Sie die Passphrase einmal manuell. Die App meldet absichtlich einen allgemeinen Fehler statt Details zur verschlüsselten Identität.
5. Fehlt die Passphrase, wählen Sie **Wiederherstellungsschlüssel nutzen**. Fügen Sie den ganzen bei Einrichtung gesicherten Wert ein. Leerzeichen und Bindestriche werden ignoriert.
6. Öffnen oder laden Sie nach dem Entsperren mit dem Wiederherstellungsschlüssel eine bekannte Datei herunter. Prüfen Sie so, ob die richtige verschlüsselte Identität geöffnet wurde.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="dosya-Vault-Wiederherstellungsmodus mit Schlüsselfeld, Entsperraktion und getrennt darunter der endgültigen Neueinrichtung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den Wiederherstellungsmodus nur mit dem bei Einrichtung gesicherten Wert. Die Neueinrichtung ist endgültig und stellt keine verschlüsselten Dateien wieder her. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Erfolgreiches Entsperren per Passphrase oder Wiederherstellungsschlüssel öffnet vorhandene verschlüsselte Bereiche. Eine erfolgreiche erneute Statusprüfung zeigt die richtige Einrichtungs- oder Entsperransicht, ohne die vorhandene Identität zu überschreiben.

## Grenzen und endgültige Aktionen

- dosya kann die Vault-Passphrase nicht zurücksetzen und fehlende Wiederherstellungsschlüssel nicht rekonstruieren.
- Das Zurücksetzen des Kontopassworts entschlüsselt keine Vault-Daten.
- Meldet der aktuelle Build fehlendes Entsperren per Wiederherstellungsschlüssel, installieren Sie die aktuelle Version und versuchen Sie erneut. Löschen Sie Vault nicht, um einen Versionsfehler zu umgehen.
- Identitätslöschung entzieht Ihnen endgültig Zugriff über diese Identität und löscht Ihre Freigaben und Bereichsmitgliedschaften. Identitäten und gemeinsamer Datenzugriff anderer Mitglieder bleiben erhalten. Wenn kein Mitglied übrig bleibt, kann niemand einen Bereich öffnen.
- Der endgültige Neustart erfordert Kontopasswort, Bestätigung und bei aktivierter Authentifizierungs-App-2FA einen aktuellen Code. E-Mail-Code-2FA kann dies nicht abschließen. Wechseln Sie vorher zur Authentifizierungs-App. Diese Prüfungen autorisieren die Löschung. Sie entschlüsseln keine alten Daten.

## Fehlerbehebung bei einzelnen Meldungen

**Verschlüsselungsstatus nicht prüfbar.** Die Identitäts- oder Verbindungsprüfung belegt nicht, dass keine Identität existiert. Wählen Sie nach Verbindungsrückkehr **Wiederholen**.

**Passphrase falsch oder keine Identität gefunden.** Prüfen Sie eigene Vault-Passphrase, Tastaturlayout und Konto. Ist die Passphrase weiter nicht verfügbar, nutzen Sie den Wiederherstellungsschlüssel.

**Der Wiederherstellungsschlüssel entsperrt Ihren Vault nicht.** Kopieren Sie erneut aus der sicheren Originalaufzeichnung. Entfernen Sie äußere Leerzeichen. Prüfen Sie Anfang und Ende sowie die Zugehörigkeit zur Vault-Identität dieses Kontos.

**Entsperren per Wiederherstellungsschlüssel ist in dieser Version noch nicht verfügbar. Versuchen Sie es nach dem nächsten Update erneut.** Aktualisieren oder laden Sie den Client neu. Versuchen Sie später erneut. Erhalten Sie die Daten. Löschen Sie Vault deshalb nicht.

**Anderes Gerät noch entsperrt.** Halten Sie es online. Laden Sie wichtige Dateien herunter, bevor Sie etwas endgültig löschen.

**Beide Zugangsdaten fehlen.** Suchen Sie in Passwortmanager-Verlauf, Offline-Aufzeichnungen und vertrauten Geräten. Fehlt alles, kann Support die Verschlüsselung nicht umgehen. Beginnen Sie nur neu, wenn Sie jede alte verschlüsselte Datei aufgeben können.

## Weitere Anleitungen

- [Zugriff auf dosya Vault wiederherstellen](/files/vault-recovery)
- [dosya Vault einrichten und entsperren](/files/vault-setup)
- [dosya Vault verstehen](/files/vault-overview)
- [Zwei-Faktor-Kontozugriff wiederherstellen](/account/two-factor-recovery)

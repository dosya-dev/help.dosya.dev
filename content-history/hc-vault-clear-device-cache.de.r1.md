---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "de",
  "revision": 1,
  "title": "Veralteten lokalen Vault-Cache sicher leeren",
  "summary": "Bereinigen Sie nur den lokalen Vault-Zustand: Beenden Sie Übertragungen, nutzen Sie Sperren und beachten Sie gespeicherte Bereichshinweise. Vermeiden Sie die endgültige Identitätslöschung.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts, packages/e2ee-client/src/file.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "lokalen Vault-Cache leeren",
    "Vault-Wiederherstellung und Diagnose",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Vault-Geheimnisse liegen nur im Arbeitsspeicher. Der Browser speichert nicht geheime Bereichshinweise: IDs, Namen, Anker zur Inhaberschaft, Workspace-Gruppierung und Freigabestatus. Passphrase, Wiederherstellungsschlüssel, Privatschlüssel, Sitzung und Dateibytes fehlen dort.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Vier Schritte in beiden Designs: Vault-Übertragungen beenden, Sperren wählen, dosya-Websitedaten löschen und bekannte Datei aus erwartetem Bereich herunterladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Cachebereinigung nutzt vorhandene Browser- und Vault-Aktionen. Eine eigene Zurücksetzen-Schaltfläche in der App gibt es dafür nicht. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Warten Sie, bis Vault kein Ladeskelett mehr zeigt und jeder Upload **Hochgeladen** oder **Upload nicht möglich.** meldet. Es gibt keine gespeicherte Übertragungswarteschlange zum Fortsetzen nach Browserbereinigung.
2. Wählen Sie im Vault-Kopfbereich **Sperren**. Dadurch werden sofort die Sitzung im Arbeitsspeicher, der offene Bereich, entschlüsselte Einträge, die Mitgliederliste und der aktuelle Fehler entfernt.
3. Laden Sie Vault neu und entsperren Sie erneut. Nutzen Sie zuerst diesen vorgesehenen Neustart. Er behält nicht geheime lokale Bereichshinweise und lädt verschlüsselten Zustand mit neuer Sitzung.
4. Bleiben veraltete Bereichsnamen, melden Sie sich ab und löschen Sie die dosya-Websitedaten in den Browsereinstellungen. Das entfernt den localStorage-Eintrag `dosya_e2ee` und weitere Websitedaten. Danach ist erneute Anmeldung nötig.
5. Kehren Sie zu **Vault** zurück. Entsperren Sie mit Passphrase oder **Wiederherstellungsschlüssel nutzen**. Lassen Sie dosya die Bereiche der serverseitigen Identität auflisten.
6. Öffnen Sie erwarteten Bereich und Ordner. Laden Sie eine kleine bekannte Datei herunter. Erfolgreiche Entschlüsselung belegt, dass Clouddaten und aktuelle Identität zusammenpassen.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="dosya-Vault-Wiederherstellung: Wiederherstellungsschlüssel, Entsperren, Passphrase nutzen sowie Vault löschen und neu einrichten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Stellen Sie nach der lokalen Bereinigung mit Passphrase oder gesichertem Wiederherstellungsschlüssel eine neue Sitzung im Arbeitsspeicher her. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vermeiden Sie die falsche Aktion.** **Vault löschen und neu einrichten** ist keine Cachebereinigung. Es löscht nach Kontopasswort-Bestätigung endgültig Ihre Vault-Identität, Freigaben und Bereichsmitgliedschaften. Andere Mitglieder behalten ihre Identität und den Zugriff auf gemeinsame Bereichsdaten. Wenn die Zwei-Faktor-Authentifizierung über eine Authentifizierungs-App läuft, ist zusätzlich ein aktueller Code nötig. Bei Zwei-Faktor-Authentifizierung per E-Mail-Code müssen Sie vor der Löschung zu einer Authentifizierungs-App wechseln.

## Erwartetes Ergebnis

Eine neue Sitzung im Arbeitsspeicher lädt verschlüsselte Bereichsmetadaten und Dateien, ohne Serverinhalte zu löschen. Bei Websitedaten-Löschung gehen nur nicht geheime Browserhinweise verloren. Die Vault-Identität bleibt intakt.

## Weitere Anleitungen

- [Vault-Zugriff mit gesicherten Zugangsdaten wiederherstellen](/files/vault-recovery)
- [Vault-Entsperrfehler beheben](/troubleshooting/vault-unlock)

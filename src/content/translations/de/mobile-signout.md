---
{
  "articleId": "hc-mobile-signout",
  "locale": "de",
  "revision": 1,
  "title": "Mobil abmelden und Kontodaten entfernen",
  "summary": "Melden Sie sich mobil bei Dosya ab. Der Serverwiderruf wird bis zu vier Sekunden versucht. Prüfen Sie nach der lokalen Bereinigung, ob das nächste Konto ohne alte Kontodaten startet.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand der Quellen apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx und Abmelde-/Bereinigungstests geprüft. Keine produktive Sitzung widerrufen.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "mobile Abmeldung",
    "mobile Kontosicherheit",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**Abmelden** startet eine zeitlich begrenzte Abmeldung, bevor die abgemeldete Ansicht erscheint. Danach folgt eine umfassende lokale Bereinigung, damit ein anderes Konto keine Cache-Daten übernimmt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Mobile Abmeldung mit Push-Abregistrierung, zeitlich begrenztem Serverwiderruf, Tokenentfernung und kontobezogener lokaler Bereinigung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die lokale Abmeldung wird auch abgeschlossen, wenn das Netzwerk den Serverwiderruf nicht bestätigen kann. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Beenden oder stoppen Sie aktive Uploads bewusst. Notieren Sie später benötigte Sicherungseinstellungen. Die Abmeldung entfernt ausstehende und gespeicherte Übertragungszustände von diesem Gerät.
2. Öffnen Sie **Einstellungen** und prüfen Sie die E-Mail-Adresse auf der Kontokarte.
3. Scrollen Sie zu **Abmelden** und tippen Sie darauf. Derzeit gibt es mobil keinen Bestätigungsdialog.
4. Dosya gewährt den registrierten Abmeldevorbereitungen zuerst bis zu **3 Sekunden** für die Entfernung der Push-Registrierung, solange das Zugriffstoken noch funktioniert.
5. Danach sendet es das neueste gespeicherte Erneuerungstoken an `/api/auth/mobile/logout`. Es wartet höchstens **4 Sekunden** auf den Serverwiderruf. Offlinezustand, Zeitüberschreitung oder Serverfehler halten das Telefon nicht angemeldet.
6. Prüfen Sie die Rückkehr zu **Willkommen zurück** oder zur einmaligen gerätebezogenen Begrüßung auf einer neuen Installation.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilansicht zur Kontoprüfung vor dem Ende der Mobilsitzung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Konto-E-Mail, bevor Sign out die unumkehrbare lokale Bereinigung startet. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Vor der abgemeldeten Ansicht werden lokale Tokens und API-Cache-Antworten gelöscht. Die bestmögliche Bereinigung stoppt Audio/Sicherung, bricht Hintergrunduploads ab und entfernt Warteschlangen, aktiven Workspace, Sicherungsregister/-verlauf/-einstellungen, Kontaktstatus, CarPlay-Verlauf, Vault-Sitzung/entschlüsselten Cache, Datei-Bytes, Bildcaches, Kontoeinführung und verknüpften iOS-Dateien-Speicherort. Das gerätebezogene Design, die Biometrieeinstellung, die Leseansicht und der Anmeldehinweis **Zuletzt verwendet** bleiben erhalten.

Bei erreichbarem Server widerruft die Abmeldung diese Mobilsitzung und ihre verknüpfte Dateianbieter-Untersitzung. Sie löscht weder das Dosya-Konto noch Workspaces, Cloud-Dateien, Freigaben oder unabhängige Sitzungen anderer Geräte.

## Erwartetes Ergebnis

Die abgemeldete Authentifizierungsansicht ersetzt die Kontooberfläche. Dieses Gerät hat keine nutzbaren lokalen Kontotokens mehr. Ein später angemeldetes anderes Konto startet ohne den Workspace-Cache des vorherigen Kontos.

## Fehlerbehebung

**Das Telefon war offline.** Die lokale Abmeldung wird trotzdem abgeschlossen. Der Serverwiderruf kann gescheitert sein. Nutzen Sie online die Web-Sitzungsverwaltung, falls Sie Sitzungen zentral widerrufen müssen.

**Nach erneuter Anmeldung fehlen Sicherungseinstellungen.** Das entspricht der lokalen Bereinigung. Wählen Sie Ziele, Ordner, Netzwerkrichtlinie und Fotoberechtigung nach Bedarf neu. Bereits hochgeladene Cloud-Sicherungen bleiben gespeichert.

**Nach Start mit gesperrtem Schlüsselbund wirkt die App abgemeldet.** Ein Hintergrundstart kann den sicheren Speicher zeitweise nicht lesen. Dabei wird keine ausdrückliche Abmeldung erfasst und es werden keine Kontodaten bereinigt. Entsperren Sie das Gerät oder starten Sie es neu, bevor Sie von einem Sitzungswiderruf ausgehen.

## Weitere Anleitungen

- [Nach lokaler Bereinigung neu anmelden](/account/mobile-sign-in)
- [Aktive Sitzungen prüfen](/account/sessions)

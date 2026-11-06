---
{
  "articleId": "hc-mobile-switch-account",
  "locale": "de",
  "revision": 1,
  "title": "Konten in der mobilen App wechseln",
  "summary": "Melden Sie das aktuelle Dosya-Konto ab, entfernen Sie seine lokalen Daten und melden Sie das zweite Konto an. Prüfen Sie Workspaces, bevor Sie die Sicherung neu starten.",
  "category": "account",
  "articleSlug": "mobile-switch-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Quellen apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/auth/sessionDrop.ts, apps/mobile/app/_layout.tsx und Kontowechseltests geprüft. Kein Wechsel auf physischem Gerät, produktiver Tokenwiderruf oder echtes Cloud-Konto genutzt.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-backup-setup"
  ],
  "keywords": [
    "mobiles Dosya-Konto wechseln",
    "Cloud-Speicher-App abmelden",
    "mobile Anmeldung ändern",
    "getrennte Sicherungskonten",
    "Dosya-Kontocache"
  ],
  "sourceRevision": 6,
  "sourceHash": "cd26b96935b07efbd1e0067a7e2e35402d5c12e602e00b0b2dfa52a43f555042"
}
---
Die mobile App zeigt keine Liste mehrerer angemeldeter Konten. Zum Wechsel nutzen Sie **Abmelden** für die aktuelle Identität und authentifizieren sich danach als die andere. Diese Grenze verhindert die Übernahme fremder Cache-Dateien, aktiver Workspaces oder Fotosicherungsregister.

Warten Sie vor Beginn wichtige Uploads ab. Die ausdrückliche Abmeldung löscht ausstehende Vorgänge auf dem Gerät auch ohne erreichbaren Abmeldeendpunkt. Fertige Cloud-Dateien bleiben beim ursprünglichen Konto und Workspace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" alt="Kontowechsel mit Uploadabschluss, ausdrücklicher Abmeldung, Anmeldung des zweiten Kontos und Workspace-Bestätigung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beenden Sie lokale Arbeit, melden Sie sich ab und prüfen Sie die zweite Identität, bevor Sie deren Sicherung aktivieren. <a class="workflow-map-full" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie **Sicherung** und die Upload-Warteschlange des ersten Kontos. Warten Sie, bis nötige Übertragungen abgeschlossen sind. Ausstehende und vorbereitete Einträge werden bei der Bereinigung verworfen.
- Prüfen Sie wichtige Dateien des ersten Kontos in einem anderen Dosya-Client, falls dieses Telefon die einzigen lokalen Originale enthält.
- Halten Sie das Passwort oder den Anbieterzugriff und den erforderlichen zweiten Faktor des zweiten Kontos bereit.
- Notieren Sie Workspaces und Sicherungsziele je Identität. Ähnliche Namen bedeuten nicht dieselbe Speichergrenze.

## Schritte

1. Wählen Sie **Einstellungen** und lesen Sie den Namen und die E-Mail-Adresse auf der Kontokarte.
2. Prüfen Sie, ob **Sicherung** ruht und kein manueller Datei-Upload mehr wartet oder läuft.
3. Kehren Sie zu **Einstellungen** zurück und tippen Sie auf **Abmelden**.
4. Dosya versucht zuerst, dieses Telefon von Push abzumelden. Danach fordert es den Server auf, die aktuelle Erneuerungssitzung und verknüpfte iOS-Dateien-Sitzung zu widerrufen. Für die Anfrage gilt eine Wartezeit von höchstens vier Sekunden. Ist das Gerät offline oder tritt ein Fehler auf, erfolgt die Abmeldung dennoch lokal.
5. Geben Sie unter **Willkommen zurück** die Zugangsdaten des zweiten Kontos in **E-Mail**/**Passwort** ein oder wählen Sie seinen Google-, GitHub- oder Apple-Zugang. Schließen Sie gegebenenfalls **Zwei-Faktor-Authentifizierung** ab.
6. Prüfen Sie unter **Einstellungen** den Namen und die E-Mail-Adresse des zweiten Kontos, bevor Sie Ordner öffnen oder sichern.
7. Wählen Sie unter **Dateien** den Ziel-Workspace im Kopfbereich und öffnen Sie einen bekannten Eintrag des zweiten Kontos.
8. Richten Sie unter **Einstellungen → Sicherung** die Ziele und die gerätespezifische Auswahl des zweiten Kontos neu ein. Die Abmeldung setzt die Fotosicherung auf Standardwerte zurück.
9. Starten Sie eine kleine Testsicherung. Prüfen Sie deren Cloud-Kopie im gewählten Workspace des zweiten Kontos.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilansicht zur E-Mail-Prüfung nach dem Wechsel des angemeldeten mobilen Dosya-Kontos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Profil-E-Mail ist der klarste Prüfpunkt vor Uploads oder Freigaben des zweiten Kontos. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Kontokarte, Workspace-Liste und Dateiansichten gehören zur zweiten Identität. Sobald der Server die Abmeldung erhält, widerruft er die mobilen Zugangsdaten des ersten Kontos. Dessen lokale Cache-Daten erscheinen nicht mehr. Bereits gespeicherte Dateien beider Konten bleiben unverändert.

## Vom Telefon entfernte Daten

Die Abmeldung stoppt Wiedergabe und Sicherung, bricht unterstützte Hintergrundaufgaben ab und entfernt Upload-Warteschlange, Sicherungsregister/-verlauf/-einstellungen, aktiven Workspace, Kontaktsicherungsstatus, Mitteilungsregistrierung, gespeicherte API-Antworten, Vorschaubildcache, heruntergeladene Datei-Bytes, CarPlay-Verlauf, Vault-Entsperrstatus und Einführungseintrag des ersten Kontos. Die Bereinigung erfolgt bestmöglich. Ein fehlerhafter Schritt verhindert keine Abmeldung.

Diese Geräteeinstellungen bleiben erhalten: **Mit Biometrie entsperren**, Hinweis auf die letzte Anmeldemethode, Design und Datei-Darstellungswahl. Die beibehaltene biometrische Sperre kann das nächste Konto sofort absichern.

## Wichtige Grenzen

- Abmelden verlangt weder Rolle noch Tarif. Mitgliedschaft und Berechtigungen werden erneut geprüft, wenn das zweite Konto einen Workspace öffnet.
- Abmelden löscht kein Konto und entfernt keine Serverdateien, Workspaces oder Abrechnungsdatensätze.
- Scheitert der Netzwerkwiderruf, können die alten Serverzugangsdaten trotz entfernter lokaler Tokens bis zu einem weiteren Widerruf oder bis zum Ende ihrer Gültigkeit aktiv bleiben. Nutzen Sie bei Geräteverlust oder Offline-Abmeldung **Sitzungen** in einem anderen angemeldeten Client.
- Nur den aktiven Workspace zu wechseln ändert keine Konto-E-Mail. Nutzen Sie den Workspace-Kopfbereich für den Wechsel zwischen Projekten und diesen Abmeldeweg für den Wechsel zwischen Konten.

## Fehlerbehebung

**Nach Abmelden erscheint noch das erste Konto.** Warten Sie den Ansichtswechsel ab und öffnen Sie Dosya neu. Wurde der Vorgang unterbrochen, nutzen Sie erneut **Einstellungen → Abmelden** und prüfen Sie **Sitzungen** anderswo.

**Im zweiten Konto ist die Ansicht Dateien leer.** Prüfen Sie die Konto-E-Mail und wechseln Sie dann den aktiven Workspace. Auch bei gültigem Konto kann die Mitgliedschaft im erwarteten Workspace fehlen.

**Frühere Sicherungseinstellungen fehlen.** Das Zurücksetzen trennt Konten bewusst. Richten Sie Ziele, Medientypen, Datum, Größe, WLAN- und Laderegeln für die neue Identität erneut ein.

**Die biometrische Sperre bleibt aktiv.** Sie gehört zur Installation, nicht zum Konto. Deaktivieren Sie **Einstellungen → Sicherheit → Mit Biometrie entsperren**, falls das für die neue Person unpassend ist.

## Weitere Anleitungen

- [Auf dem Mobilgerät bei Dosya anmelden](/account/mobile-sign-in)
- [Sitzungen prüfen und widerrufen](/account/sessions)
- [Mobile Fotosicherung einrichten](/files/mobile-photo-backup)

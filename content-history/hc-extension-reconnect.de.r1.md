---
{
  "articleId": "hc-extension-reconnect",
  "locale": "de",
  "revision": 1,
  "title": "Save to dosya nach Abmeldung neu verbinden",
  "summary": "Starten Sie eine neue Browserautorisierung, bestätigen Sie die Dosya-Einwilligungsseite und prüfen Sie vor weiteren Aufnahmen Konto und Speicherordner.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx und apps/web/src/pages/connect/extension.tsx geprüft: neue PKCE-Übergabe, fünfminütiges Zeitfenster für offene Versuche, Einwilligungslabels, begrenzter Zugriff und Identitätsprüfung nach Rückkehr. Nur lokale Repository-Belege; keine produktive Anfrage.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "Save to dosya neu verbinden",
    "Browser-Erweiterung abgemeldet",
    "Erweiterungssitzung abgelaufen",
    "Anmeldung mit dosya",
    "Erweiterung autorisieren"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
Die Erweiterung hat eine eigene Dosya-Sitzung, getrennt von der Website. Verbinden Sie neu, wenn das Popup wieder abgemeldet ist oder eine unterstützte Browsermeldung **Signed out of dosya** und **Sign in again from the popup** zeigt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Weg vom abgemeldeten Erweiterungs-Popup über die Dosya-Kontoeinwilligung zum wiederhergestellten Ziel Saving to." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beginnen Sie im abgemeldeten Popup und bestätigen Sie die neu geöffnete Dosya-Anfrage. Prüfen Sie nach der Rückkehr die Konto-E-Mail und <strong>Saving to</strong>. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Neuverbinden

- Melden Sie sich vollständig beim empfangenden Dosya-Konto an, auch mit gegebenenfalls nötigem Passkey oder zweitem Faktor.
- Öffnen Sie die Erweiterung im Browserprofil ihrer Installation. Andere Profile haben getrennten Erweiterungsspeicher und eigene Sitzungen.
- Lassen Sie Fehlerzeilen bis zur wiederhergestellten Kontoverbindung unverändert. Sonst endet eine Wiederholung mit dem Status **Signed out**.

## Schritte: Konto neu verbinden

1. Öffnen Sie über die Browserleiste das Popup **Save to dosya** und wählen Sie **Sign in with dosya**.
2. Fragt der Browser nach der Berechtigung zum Zugriff auf `api.dosya.dev` und `app.dosya.dev`, bestätigen Sie beide Dosya-Ursprungsadressen. Bei Ablehnung bleibt das Popup abgemeldet und zeigt **dosya needs permission to reach api.dosya.dev to save files**.
3. Melden Sie sich im neuen Fenster oder Tab normal bei Dosya an. Die Erweiterung erhält das genehmigte Ergebnis, nie das auf der Kontoseite eingegebene Passwort.
4. Prüfen Sie unter **Verbindung von „In dosya speichern“ für [browser]** die Zugriffsliste und wählen Sie **Zulassen**. Die Verbindung erlaubt, Dateien zu speichern, Ordner zu erstellen und Freigabelinks für selbst gespeicherte Dateien anzulegen. Löschen, Umbenennen, Verschieben, Kontoänderungen sowie Team- und Abrechnungsverwaltung sind ausgeschlossen.
5. Kehren Sie zum Popup zurück. Safaris Tab-Übergabe zeigt zuerst **„In dosya speichern“ verbunden** und **Sie können diesen Tab schließen.** Schließen Sie diesen Tab und öffnen Sie das Popup erneut.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Verbundenes Popup Save to dosya mit Konto-E-Mail, Ziel Saving to und zwei Browser-Aufnahmeschaltflächen." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Nach erfolgreicher Rückkehr ersetzt die Ansicht mit Konto-E-Mail, Zielauswahl und Speicheraktionen den Anmeldebildschirm. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wiederhergestellte Sitzung prüfen

Prüfen Sie die E-Mail-Adresse in der Kopfzeile des Popups sowie den ganzen Workspace- und Ordnernamen unter **Saving to**. Ein abgelaufenes Token lässt die bisherige Zielwahl normalerweise bestehen. Während die Sitzung nicht nutzbar war, kann der Ordner aber umbenannt, entfernt oder unzugänglich geworden sein.

Speichern Sie einen unbedenklichen sichtbaren Screenshot und beobachten Sie **Recent saves**. Ein grünes Häkchen bestätigt den Cloud-Upload. Die fertige Zeile öffnet die Datei in Dosya. Fehlerzeilen behalten **Retry now**. Wiederholen Sie erst bei richtigem Konto und Ziel.

## Erwartetes Ergebnis

Das Popup zeigt die gewünschte E-Mail, einen zugänglichen Speicherort unter **Saving to** und aktive Aufnahmeaktionen. Ein kleiner Test wird genau einmal in diesem Ordner gespeichert und lässt sich aus der fertigen Zeile unter Recent saves öffnen.

## Wenn Neuverbinden nicht abschließt

**Das Popup zeigt noch die Anmeldung.** Starten Sie über das aktuelle **Sign in with dosya** statt über alte Einwilligungslesezeichen oder Rückruf-Tabs. Ein offener Versuch gilt fünf Minuten als aktuell. Warten Sie nach einem Abbruch dieses Zeitfenster ab und beginnen Sie neu im Popup.

**Die Einwilligungsseite meldet Dieser Link ist unvollständig.** Schließen Sie sie. Erforderliche state- und Rückrufwerte kommen aus der Erweiterung. Eine kopierte Adresse lässt sich nicht manuell reparieren.

**Die Seite meldet Too many requests.** Die Autorisierung erlaubt 10 Versuche in 15 Minuten pro Websitzung. Betätigen Sie die Schaltfläche nicht erneut und warten Sie dieses Zeitfenster ab.

**Nach Rückkehr erscheint das falsche Konto.** Wählen Sie im Popup unter **Settings** die Aktion **Sign out**. Autorisieren Sie dann das richtige Konto. Ausdrückliches Abmelden löscht Ziel, zuletzt verwendete Ordner, ausstehende Aufnahmen und gecachte Ordnerdaten dieser Installation. Klären Sie benötigte offene Vorgänge vorher.

**Eine widerrufene Sitzung wird immer wieder abgemeldet.** Prüfen Sie in der Web-App unter **Profil → Sitzungen** die Browser-Erweiterungssitzung. Bestätigen Sie den beabsichtigten Widerruf und starten Sie eine neue Autorisierung.

## Verwandte Anleitungen

- [Save to dosya installieren und verbinden](/extension/install-and-connect)
- [Speicherziel der Browser-Erweiterung wählen](/extension/extension-save-folder)
- [Aktive Sitzungen prüfen](/account/sessions)

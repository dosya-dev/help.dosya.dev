---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "de",
  "revision": 1,
  "title": "Eine geprüfte mobile Dosya-App installieren",
  "summary": "Installieren Sie Dosya über die gepflegten Links zu iOS, Google Play, AppGallery oder direkter APK. Prüfen Sie die Paketkennung und vermeiden Sie Signaturkonflikte.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts und Store-Link-/Update-Tests geprüft. Kein Store, keine APK und kein produktiver Endpunkt geöffnet.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "geprüfte mobile App installieren",
    "Einrichtung und Berechtigungen auf Mobilgeräten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Nutzen Sie Dosyas gepflegte Mobilseite, um ähnlich benannte oder neu verpackte Apps zu vermeiden. Die offiziellen Kennungen bleiben gleich, auch wenn Store-Bilder oder Versionsnummern wechseln.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="Geprüfter Installationsweg über Dosyas gepflegte Store-Kennungen oder eine Android-APK mit Prüfsumme." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie vor der Installation die Plattformkennung ab und bleiben Sie unter Android bei einem Vertriebskanal mit einheitlicher Signatur. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie `https://dosya.dev/mobile/` auf dem Gerät, auf dem Sie die App installieren möchten.
2. Wählen Sie für iPhone oder iPad die App-Store-Schaltfläche. Prüfen Sie die Eintrags-ID **6796702157**, die iOS-Bundle-ID `dev.dosya.app` und den angezeigten Namen **Dosya: Cloud Backup & Storage**. Mindestversion: **iOS 15.1**.
3. Prüfen Sie für Google Play unter Android das Paket `dev.dosya`. Huawei-Geräte können dem gepflegten AppGallery-Link zum Eintrag `C119259287` folgen. Android wird ab **7.0** unterstützt.
4. Wählen Sie für den direkten Android-Build auf der Dosya-Seite **Download .apk**. Vergleichen Sie den angezeigten SHA-256-Wert mit `shasum -a 256 <file>` unter macOS/Linux oder `certutil -hashfile <file> SHA256` unter Windows.
5. Öffnen Sie die heruntergeladene Datei. Erlauben Sie Chrome oder Files auf Nachfrage von Android die Installation aus dieser Quelle. Kehren Sie zurück und wählen Sie **Install**. Play Protect kann die Datei prüfen.
6. Starten Sie Dosya und öffnen Sie nach der Anmeldung **Einstellungen**. Der Wert **Version** am Seitenende stammt aus dem installierten Programmpaket.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite mit den gepflegten Installationswegen für iPhone und Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die offizielle Seite trennt Store-Builds von der direkt signierten Android-APK. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Google-Play-Builds und direkte APKs haben unterschiedliche Signaturzertifikate. Android installiert keinen dieser Builds über den jeweils anderen und kann **App not installed** oder `INSTALL_FAILED_UPDATE_INCOMPATIBLE` anzeigen. Vor einem Wechsel des Vertriebskanals müssen Sie deinstallieren. Dabei werden lokale Token, Cache, vorgemerkte Aufgaben und Sicherungskonfiguration entfernt. Cloud-Dateien bleiben im Konto.

Direkte APK-Builds prüfen die Dosya-API auf einen neueren Android-`versionCode`. Die Anfrage wird nach **8 Sekunden** abgebrochen. Ein eindeutiges Ergebnis bleibt **sechs Stunden** im Cache. Bei einer neueren Version zeigt die Seite Einstellungen **Version X ist verfügbar** und öffnet die Downloadseite. Die App lädt die APK weder herunter noch installiert sie unbemerkt. Store-Builds führen diese Prüfung des direkten Vertriebskanals nie aus.

## Erwartetes Ergebnis

Die installierte App heißt dosya.dev, öffnet für abgemeldete Personen den Begrüßungs-/Anmeldeablauf und zeigt unter Einstellungen die Version der laufenden App. Die Installation allein meldet Sie nicht an, fordert keinen Fotozugriff an und ändert den Cloud-Speicher nicht.

## Fehlerbehebung

**Die Prüfsumme weicht ab.** Löschen Sie die APK und laden Sie sie erneut von der gepflegten Seite. Installieren Sie keine Datei mit abweichendem SHA-256-Wert.

**Ein Store meldet ein nicht unterstütztes Gerät.** Prüfen Sie die Mindestversionen: iOS 15.1 oder Android 7.0. Dosya unterstützt kein direktes iPhone-Paket.

**Android ersetzt die aktuelle App nicht.** Bleiben Sie bei einem Vertriebskanal. Schließen Sie Uploads ab, deinstallieren Sie die anders signierte Kopie, installieren Sie dann über Play oder die direkte Seite und richten Sie das Gerät neu ein.

## Weitere Anleitungen

- [Vollständige Anleitung zur mobilen Installation](/account/mobile-install)
- [Berechtigungen nach geprüfter Installation festlegen](/account/mobile-permissions)

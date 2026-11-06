---
{
  "articleId": "hc-mobile-install",
  "locale": "de",
  "revision": 1,
  "title": "Die Dosya-App auf dem Mobilgerät installieren",
  "summary": "Installieren Sie Dosya ab iOS 15.1 oder Android 7.0 aus dem offiziellen Store oder als unterstützte Android-APK. Prüfen Sie den Build vor der Anmeldung auf dem Gerät.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts und Store-Link-Tests geprüft. Installation auf einem echten Telefon nicht wiederholt. Keine Anfrage an einen Live-Store oder produktiven Download gesendet.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Dosya-App auf Mobilgerät installieren",
    "Cloud-Speicher-App für iPhone",
    "Android-App zur Dateisicherung",
    "Dosya-APK herunterladen",
    "Cloud-Speicher auf Google Play"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
Die mobile Dosya-App unterstützt **iOS ab 15.1** und **Android ab 7.0**. Die iPhone-App wird über den App Store vertrieben. Unter Android können Sie Google Play, Huawei AppGallery oder die aktuelle, von Dosya verlinkte direkte APK nutzen.

Nutzen Sie die Schaltflächen auf `https://dosya.dev/mobile/`, statt nach dem Namen zu suchen. Die gepflegten Links führen zum iPhone-Eintrag mit App Store-ID `6796702157`, zum Android-Store-Paket `dev.dosya` und zum neuesten direkten Build, den die Dosya-API bereitstellt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Installationsübersicht: offizielle Quelle für die mobile App wählen, Kompatibilität prüfen und Dosya öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beginnen Sie auf der gepflegten Mobilseite, wählen Sie den Vertriebskanal für Ihre Plattform und prüfen Sie den installierten Build unter Settings. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

### iPhone oder iPad

1. Öffnen Sie `https://dosya.dev/mobile/` und suchen Sie die Karte **iPhone**.
2. Prüfen Sie, ob auf dem Gerät iOS ab 15.1 läuft, und tippen Sie auf **Download on the App Store**.
3. Prüfen Sie, ob das Ziel die App Store-ID `6796702157` und den Namen **Dosya: Cloud Backup & Storage** zeigt.
4. Installieren Sie die App über Apples üblichen Bestätigungsvorgang.
5. Öffnen Sie Dosya. Zuerst sollte der Begrüßungs- oder Anmeldeablauf für abgemeldete Personen erscheinen. Die Installation allein fordert keinen Zugriff auf die Fotomediathek an.

### Android: Installation aus einem Store

1. Nutzen Sie auf derselben Mobilseite **Get it on Google Play** für das Paket `dev.dosya`. Huawei-Telefone ohne Play können über das AppGallery-Symbol den Eintrag `C119259287` öffnen.
2. Prüfen Sie, ob mindestens Android 7.0 installiert ist, und lassen Sie den gewählten Store die App installieren.
3. Behalten Sie den Vertriebskanal Ihrer Google-Play- oder AppGallery-Installation bei, damit dieser Store künftige Dosya-Updates bereitstellt.

### Android: Installation der direkten APK

1. Wählen Sie auf der Dosya-Mobilseite **Download .apk**. Wird ein SHA-256-Wert angezeigt, vergleichen Sie ihn vor der Installation: mit `shasum -a 256 <file>` unter macOS oder Linux oder mit `certutil -hashfile <file> SHA256` unter Windows.
2. Öffnen Sie die APK über die Browserbenachrichtigung oder **Files → Downloads**.
3. Fragt Android, welche App unbekannte Anwendungen installieren darf, erlauben Sie es der App, die die Datei geöffnet hat, etwa Chrome oder Files. Kehren Sie dann zurück.
4. Tippen Sie auf **Install** und lassen Sie Play Protect das Paket prüfen, falls angeboten.
5. Öffnen Sie Dosya und prüfen Sie später unter **Einstellungen** den Wert **Version**. Die App liest ihn aus dem installierten Programmpaket.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Dosya-Downloadseite für Mobilgeräte mit getrennten Verfügbarkeitskarten für iPhone und Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Die Mobilseite trennt den App-Store-Weg von den Android-Stores und dem direkten Download. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die installierte App öffnet sich als **dosya.dev**, zeigt unter **Einstellungen** ihre Buildnummer und bietet die mobile Anmeldung an. Cloud-Dateien, Kontomitgliedschaften und Workspace-Inhalte ändern sich erst, wenn Sie sich authentifizieren und eine Aktion ausführen.

## Regeln für Android-Vertriebskanäle

- Google Play signiert seinen Build mit einem anderen Signaturschlüssel als die direkte APK. Android installiert keinen der beiden über den jeweils anderen. Es kann **App not installed** oder `INSTALL_FAILED_UPDATE_INCOMPATIBLE` anzeigen.
- Für den Wechsel zwischen Play und direktem Vertriebskanal müssen Sie die bestehende App zuerst deinstallieren. Dabei werden lokale Token, Cache-Dateien, vorgemerkte Aufgaben und die Sicherungskonfiguration vom Telefon entfernt. Dateien, die bereits im Dosya-Konto liegen, bleiben im Cloud-Speicher.
- Google Play aktualisiert keine direkte APK-Installation. Die App prüft alle paar Stunden auf einen neueren direkten Build und zeigt bei Verfügbarkeit einen Eintrag unter **Einstellungen**.
- Entziehen Sie der Installationsquelle nach der Einrichtung die Berechtigung, bleibt Dosya installiert. Android fragt erst wieder, wenn diese Quelle eine weitere APK installieren muss.
- Dosya unterstützt unter iOS keine direkte Paketinstallation. Nutzen Sie auf Apple-Geräten den App-Store-Eintrag.

## Fehlerbehebung

**Der Store meldet, das Gerät werde nicht unterstützt.** Prüfen Sie die Betriebssystemversion. Veröffentlichte Mindestversionen: iOS 15.1 oder Android 7.0.

**Android meldet „App not installed“.** Werden Play- und direkter Build gemischt, schließen Sie Cloud-Uploads ab, deinstallieren Sie die aktuelle App und installieren Sie aus dem gewählten Vertriebskanal. Danach müssen Sie sich erneut anmelden und die Sicherung neu einrichten.

**Die Prüfsumme der heruntergeladenen APK stimmt nicht.** Löschen Sie sie und laden Sie eine neue Kopie von der offiziellen Mobilseite. Installieren Sie keine Datei mit abweichendem SHA-256-Ergebnis.

**Unter Einstellungen fehlt die Version.** Öffnen Sie den installierten Release-Build erneut. Die App liest bewusst die Version des laufenden Programmpakets statt eines vermuteten Konfigurationswerts.

## Weitere Anleitungen

- [Die passende Dosya-App wählen](/account/choose-app)
- [Auf dem Mobilgerät bei Dosya anmelden](/account/mobile-sign-in)
- [Mobile Berechtigungen verwalten](/account/mobile-permissions)

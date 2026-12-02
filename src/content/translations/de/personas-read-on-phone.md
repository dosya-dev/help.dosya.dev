---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "de",
  "revision": 2,
  "title": "Fotos für Personas auf dem Smartphone lesen",
  "summary": "Legen Sie fest, wann die dosya-App Fotos für Personas liest, lassen Sie sie auf iPhone oder Android im Hintergrund weiterlesen und prüfen Sie Fortschritt und Wartegründe.",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/mobile/app/personas/index.tsx, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/FirstRun.tsx, apps/mobile/src/personas/device/gate.ts, apps/mobile/src/personas/device/settings.ts, apps/mobile/src/personas/device/background.ts, apps/mobile/src/personas/device/background-strings.ts, apps/mobile/src/personas/device/models.ts, apps/mobile/src/personas/device/engine-host.ts, apps/mobile/modules/dosya-personas-background/index.ts, apps/mobile/src/files/menu/MenuSections.tsx und apps/mobile/src/i18n/messages/en.json. Nicht getestet wurden das Lesen im Hintergrund auf einem echten iPhone oder Android-Smartphone, das fortgesetzte Lesen unter iOS 26, die Android-Benachrichtigung, der Akkuverbrauch und die Store-Version mit diesen Einstellungen.",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas Smartphone",
    "Personas im Hintergrund lesen",
    "Wann Personas liest",
    "Fotos beim Laden lesen",
    "Personas Akku",
    "Personas mobile Daten"
  ],
  "sourceRevision": 2,
  "sourceHash": "89394a052a80ddfddc57d36db499cb0e5bed4b7a0c7c310af8c9ca226fadce59"
}
---
Auf dem Smartphone liest die dosya-App Ihre Fotos für Personas selbst. Sie legen fest, wann sie das darf: nur bei geöffneter App, während das Smartphone lädt oder jederzeit. Das Smartphone prüft außerdem WLAN, Akku und Temperatur, damit das Lesen weder Ihr Datenvolumen aufbraucht noch den Akku leert.

Diese Einstellungen gelten nur für dieses Smartphone. Ihr Computer und Ihre anderen Smartphones behalten ihre eigenen Einstellungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" alt="Vier Schritte: Personas auf dem Smartphone öffnen, die Einstellungen aufrufen, festlegen, wann gelesen wird, und über mobile Daten entscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Beim Laden</strong> ist voreingestellt. Aktivieren Sie <strong>Mobile Daten nutzen</strong>, um auch ohne WLAN zu lesen. <a class="workflow-map-full" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Melden Sie sich in der dosya-App an und wählen Sie den Workspace, dessen Fotos gruppiert werden sollen.
- Aktivieren Sie Personas für sich in diesem Workspace. Die ersten Schritte stehen in [Personen mit Personas finden und benennen](/files/personas).
- Halten Sie Ihre Vault-Passphrase oder Ihren Notfallcode bereit. Personas schützt damit Ihre Personen. Siehe [Vault auf dem Mobilgerät entsperren](/files/mobile-vault-unlock).
- Öffnen Sie Personas einmal mit der App im Vordergrund und mit Internetverbindung. Beim ersten Mal lädt die App etwa 40 MB an Dateien herunter, die sie zum Erkennen von Gesichtern braucht, und zwar nur, solange sie geöffnet ist.

## Schritte: Personas und die Einstellungen öffnen

1. Öffnen Sie im Tab **Dateien** das Seitenmenü und tippen Sie auf **Personas**.
2. Wird **Personen auf Ihren Fotos finden** angezeigt, tippen Sie auf **Lesen auf diesem Gerät starten**. Richten Sie Vault ein oder entsperren Sie ihn, wenn die App danach fragt.
3. Tippen Sie auf das Zahnrad oben in der Ecke. Für Screenreader heißt es **Personas-Einstellungen**.

## Schritte: festlegen, wann Ihr Smartphone liest

1. Suchen Sie unter **Personas-Einstellungen** den Punkt **Wann Personas liest**.
2. Wählen Sie, wann das Smartphone Fotos lesen darf:
   - **Nur bei geöffnetem dosya**: Gelesen wird nur, während die App auf dem Bildschirm ist. Das Smartphone muss trotzdem am Ladegerät hängen.
   - **Beim Laden**: die Voreinstellung. Gelesen wird bei geöffneter App oder im Hintergrund, solange das Smartphone lädt.
   - **Jederzeit**: Gelesen wird auch im Akkubetrieb. Das Lesen wartet, wenn der Akku unter 20 % liegt und das Smartphone nicht angeschlossen ist oder wenn der Stromsparmodus aktiv ist.
3. Legen Sie fest, ob **Mobile Daten nutzen** aktiv sein soll. Die Einstellung ist anfangs aus, Fotos werden also nur über WLAN gelesen. Schalten Sie sie ein, um das Lesen über Ihre Mobilfunkverbindung zu erlauben.

Unabhängig von der gewählten Option wartet das Lesen, solange das Smartphone heiß ist. Das Lesen im Hintergrund wartet außerdem, solange dosya Musik oder Audio abspielt.

## iPhone: Lesen im Hintergrund

Bei **Beim Laden** oder **Jederzeit** entscheidet das iPhone, wann dosya Zeit im Hintergrund bekommt. In der Praxis ist das meist nachts beim Laden, der Fortschritt kann also schubweise kommen.

- Erscheint unter der Auswahl **Background App Refresh is off for dosya**, tippen Sie auf **Einstellungen öffnen** und aktivieren Sie die Hintergrundaktualisierung für dosya.
- Ab iOS 26 bietet die Fortschrittskarte auf dem Personas-Bildschirm bei **Jederzeit** die Option **Im Hintergrund weiterlesen**. Tippen Sie darauf, bevor Sie die App verlassen. Das iPhone zeigt dann **Fotos für Personas werden gelesen** mit einer Anzahl, während es weiterliest.
- Wischen Sie dosya nicht aus dem App-Umschalter. Sonst gibt das iPhone der App unter Umständen keine Hintergrundzeit mehr.

## Android: Lesen im Hintergrund

- Wenn Sie zum ersten Mal **Beim Laden** oder **Jederzeit** wählen, fragt dosya einmal, ob es Benachrichtigungen senden darf. Erlauben Sie das. Android braucht eine sichtbare Benachrichtigung, damit die App im Hintergrund weiterlesen kann.
- Während des Lesens zeigt eine Benachrichtigung **Fotos für Personas werden gelesen** mit einer Anzahl. Mit der Schaltfläche **Pausieren** darin pausieren Sie Personas auf diesem Smartphone.
- Erscheint **Tippen, um Fotos für Personas weiterzulesen**, tippen Sie darauf. Die App öffnet sich und liest weiter.
- Erscheint unter der Auswahl **Notifications are off for dosya** oder die Akkuwarnung, tippen Sie auf **Einstellungen öffnen** und erlauben Sie dosya, im Hintergrund zu laufen. Die Hersteller benennen diese Einstellungen unterschiedlich.

Dieselben Akkubeschränkungen des Smartphones können auch die Sicherung bremsen. [Akkubeschränkungen prüfen, die Sicherungen pausieren](/files/mobile-backup-battery-restrictions) führt durch diese Einstellungen.

## Fortschritt prüfen

- Die Karte oben auf dem Personas-Bildschirm zeigt **Read … of … photos on this device**, einen Fortschrittsbalken und **Pausieren** oder **Fortsetzen**.
- Unter dem Balken bestätigt **Liest im Hintergrund weiter, solange geladen wird** oder **Liest im Hintergrund weiter**, dass das Lesen im Hintergrund eingerichtet ist.
- Bleibt die Anzahl stehen, nennt die Karte, worauf sie wartet, etwa **Warten auf WLAN** oder **Warten auf ein Ladegerät**.
- Unter **Personas-Einstellungen** zeigt die Zeile **Last background read**, wann das Smartphone zuletzt im Hintergrund gelesen hat und wie viele Fotos es geschafft hat.
- Die Karte verschwindet, sobald alle Fotos gelesen sind.

Die neuesten Fotos werden zuerst gelesen. Eine Person erscheint, sobald ihr Gesicht auf mindestens 3 Fotos gefunden wurde.

## Erwartetes Ergebnis

Ihr Smartphone liest Fotos unter den gewählten Bedingungen, die Anzahl auf der Personas-Karte steigt mit der Zeit, und neue Personen erscheinen im Raster. Was dieses Smartphone liest, fließt in Ihren verschlüsselten Personenindex, sodass Ihre anderen Geräte dieselben Personen sehen.

## Weitere Anleitungen

- [Personen mit Personas finden und benennen](/files/personas)
- [Wenn Personas keine Fotos liest](/files/personas-not-reading)
- [Fotos für Personas am Computer lesen](/files/personas-read-on-computer)
- [Vault auf dem Mobilgerät entsperren](/files/mobile-vault-unlock)
- [Akkubeschränkungen prüfen, die Sicherungen pausieren](/files/mobile-backup-battery-restrictions)
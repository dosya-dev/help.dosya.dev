---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "de",
  "revision": 2,
  "title": "Fotos für Personas am Computer lesen",
  "summary": "Desktop-App und Browser für das Lesen mit Personas vergleichen, das Lesen am Laufen halten, ein Gerät pausieren und sehen, wie Ihre Geräte bereits gelesene Fotos teilen.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json und apps/mobile/src/i18n/messages/en.json. Nicht getestet wurden die Lesegeschwindigkeit, das Verhalten bei minimiertem oder in den Infobereich geschlossenem Desktop-Fenster und das Teilen gelesener Fotos zwischen echten Geräten.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas Desktop-App",
    "Personas Browser",
    "Personas Lesegeschwindigkeit",
    "Personas pausieren",
    "Personas mehrere Geräte",
    "Fotos am Computer lesen"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
Personas kann Ihre Fotos in der dosya-Desktop-App oder im Browser unter app.dosya.dev lesen. Beide lesen direkt auf Ihrem Computer. Sie unterscheiden sich in der Geschwindigkeit und darin, wann sie anhalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Vier Schritte: Personas am Computer öffnen, das Lesen starten, App oder Tab geöffnet lassen und den Fortschritt prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Desktop-App liest weiter, solange sie geöffnet ist. Ein Browser liest nur, solange der dosya-Tab sichtbar ist. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wählen, wo gelesen wird

**Desktop-App.** Hier geht das Lesen am schnellsten. Auf einem Computer mit freien Prozessorkernen bearbeitet die App mehrere Fotos parallel. Sie liest weiter, solange die App geöffnet ist, auch wenn ihr Fenster nicht sichtbar ist. Darauf weist auch die Smartphone-App auf ihrem ersten Bildschirm hin: **In der Desktop-App geht das Lesen schneller.**

**Browser.** Gelesen wird nur, solange der dosya-Tab sichtbar ist. Wechseln Sie zu einem anderen Tab oder minimieren Sie das Fenster, hält das Lesen an und läuft weiter, sobald Sie zurückkehren. Im Browser auf Smartphone oder Tablet wird jeweils nur ein Foto gelesen, um Arbeitsspeicher zu sparen.

**Smartphone-App.** Auch Ihr Smartphone kann lesen, sogar im Hintergrund. Siehe [Fotos für Personas auf dem Smartphone lesen](/files/personas-read-on-phone).

Sie müssen sich nicht für eine Variante entscheiden. Fotos, die eines Ihrer Geräte gelesen hat, werden in Ihrem verschlüsselten Personenindex vermerkt, und Ihre anderen Geräte überspringen sie.

## Schritte: in der Desktop-App lesen

1. Installieren Sie die App und melden Sie sich an. Siehe [Desktop-App installieren und anmelden](/desktop/install-and-sign-in).
2. Wählen Sie den Workspace und öffnen Sie **Personas** in der Seitenleiste unter Dateien. Fehlt der Eintrag, aktualisieren Sie die App.
3. Wählen Sie **Lesen auf diesem Gerät starten** und richten Sie Vault ein oder entsperren Sie ihn, wenn danach gefragt wird.
4. Lassen Sie die App geöffnet. Die Fortschrittskarte zählt die auf diesem Gerät gelesenen Fotos.

## Schritte: im Browser lesen

1. Öffnen Sie app.dosya.dev in einem aktuellen Browser und wählen Sie den Workspace.
2. Öffnen Sie **Personas** in der Seitenleiste unter Dateien und wählen Sie **Lesen auf diesem Gerät starten**.
3. Lassen Sie den dosya-Tab während des Lesens im Vordergrund. Beim ersten Mal lädt der Browser etwa 35 MB an Dateien herunter, die er für die Gesichtserkennung braucht.

Zeigt die Karte **Dieser Browser kann keine Fotos lesen. Ihre anderen Geräte schon.**, fehlt diesem Browser etwas, das zum Lesen nötig ist. Aktualisieren Sie ihn, versuchen Sie einen anderen Browser oder lesen Sie stattdessen in der Desktop-App.

## Ein Gerät pausieren

- Wählen Sie auf der Fortschrittskarte **Pausieren** und später **Fortsetzen**, wenn es weitergehen soll.
- Oder öffnen Sie **Personas-Einstellungen** und schalten Sie **Auf diesem Gerät lesen** aus oder ein.

Die Pause gilt nur für diesen Computer. Ihr Smartphone und andere Computer lesen mit ihren eigenen Einstellungen weiter.

## Erwartetes Ergebnis

Die Anzahl auf der Fortschrittskarte steigt, solange die Desktop-App geöffnet oder der Browser-Tab sichtbar ist. Die neuesten Fotos kommen zuerst. Personen erscheinen auf jedem Gerät, auf dem Sie angemeldet sind, sobald ihr Gesicht auf mindestens 3 Fotos gefunden wurde.

## Weitere Anleitungen

- [Personen mit Personas finden und benennen](/files/personas)
- [Fotos für Personas auf dem Smartphone lesen](/files/personas-read-on-phone)
- [Wenn Personas keine Fotos liest](/files/personas-not-reading)
- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
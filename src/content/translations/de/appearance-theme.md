---
{
  "articleId": "hc-appearance-theme",
  "locale": "de",
  "revision": 1,
  "title": "Helle oder dunkle Darstellung wählen",
  "summary": "Wählen Sie Hell, Dunkel oder System und eines von acht Designs. Prüfen Sie die Kontosynchronisierung und beheben Sie Fehler beim Speichern der Darstellung auf diesem Gerät.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 anhand von apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts und apps/api/src/pages/api/me/appearance.ts geprüft. Kein Produktionsprofil wurde geändert. Die Prüfung legte kein dauerhaftes Design fest.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "helles Design",
    "dunkles Design",
    "Darstellung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
Die Darstellung ist eine Kontoeinstellung aus Farbdesign (**Design**) und **Modus**. Der Modus ist **Hell**, **Dunkel** oder **System**. System folgt der Hell-/Dunkeleinstellung des Geräts. Die Auswahl ändert Dosyas Oberfläche, niemals Dateiinhalte, das Design von Freigabelinks oder die Ansicht der Empfänger.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Darstellungsablauf mit Modus, Farbdesign, Sofortvorschau, Speichern im Konto und Prüfung durch Neuladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie den Modus und die Farbpalette getrennt. Laden Sie dann neu, um eine gespeicherte Kontoeinstellung von der lokalen Vorschau zu unterscheiden. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verfügbare Auswahl

Die vollständige Seite **Darstellung** bietet acht Designs: **Standard**, **Mono**, **Claude**, **Bernstein**, **Ozean**, **Kaugummi**, **Vercel** und **Neobrutalismus**. Jedes funktioniert mit allen drei Modi. Bei einer neuen oder ungültigen Einstellung gelten das Design **Standard** und der Modus **System**.

Das Avatar-Menü enthält eine kompakte Zeile **Darstellung** nur mit den Auswahlfeldern **Hellmodus** und **Dunkelmodus**. Die Auswahl lässt das Menü offen und behält das Farbdesign bei. Öffnen Sie die verlinkte Darstellungsseite für **System** oder eine andere Farbpalette.

## Schritte

1. Öffnen Sie das Kontomenü und wählen Sie **Darstellung** oder öffnen Sie direkt `/profile/appearance`.
2. Wählen Sie unter **Modus** die Option **Hell**, **Dunkel** oder **System**.
3. Wählen Sie unter **Design** eines der acht beschrifteten Farbfelder.
4. Prüfen Sie Navigation, Dateien, ein Einstellungsformular, Fokusmarkierungen, Statusfarben und benötigte Code- oder Dokumentvorschauen.
5. Laden Sie die Seite neu. Modus und Design sollten aus dem Kontoprofil wiederhergestellt werden.
6. Melden Sie sich in einem anderen unterstützten Browser oder auf einem anderen Gerät an und prüfen Sie den Abgleich der Kontoeinstellung.

Die Seite zeigt jede Änderung sofort, speichert sie lokal im Browser und sendet Design und Modus gemeinsam an die Konto-API. Es gibt keine Tarifvoraussetzung, und keine Workspace-Berechtigung ist nötig. Jede Auswahl lässt sich rückgängig machen und ändert keine gespeicherten Dateien.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilansicht zur Prüfung, für welches Konto die Dosya-Darstellung gespeichert wird." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die gespeicherte Farbpalette und der Modus werden für dieses Konto übernommen, wenn eine andere Sitzung das Kontoprofil lädt. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Speichern, Animation und Wiederherstellung

Lehnt die Darstellungsseite das Speichern ab, kehren der vorherige Modus und die Farbpalette zurück. Es erscheint **Nicht gespeichert.** mit dem Serverfehler oder „Design konnte nicht gespeichert werden.“ Stellen Sie die Verbindung wieder her, wählen Sie einmal neu und laden Sie vor dem Test auf einem anderen Gerät neu.

Die Hell-/Dunkelauswahl im Avatar-Menü wirkt lokal sofort und startet das Speichern im Konto im Hintergrund. Da dieser Kurzbefehl kein Speicherergebnis zeigt, ist das Neuladen die entscheidende Prüfung, ob die Auswahl erhalten bleibt.

Unterstützte Browser zeigen beim bewussten Designwechsel eine kurze Wischanimation. Dosya lässt sie weg, wenn das Gerät **prefers-reduced-motion: reduce** meldet oder der Browser die View Transitions API nicht unterstützt. Im Modus System reagiert die geöffnete App auf Änderungen des Betriebssystemdesigns.

Ist ein Bedienelement mit einer Farbpalette schwer lesbar, wählen Sie **Standard** und den für die Umgebung am besten lesbaren Modus. Darstellungsänderungen haben keine Auswirkungen auf Berechtigungen, Speicher, Uploads, Links oder die Benachrichtigungszustellung.

## Erwartetes Ergebnis

Farbpalette und Modus gelten sofort, bleiben nach erfolgreichem Speichern beim Neuladen erhalten und werden in einer weiteren unterstützten Sitzung desselben Kontos abgeglichen. System folgt dem Gerätedesign. Ein ausdrücklich gewählter Modus Hell oder Dunkel bleibt unverändert.

## Weitere Anleitungen

- [Ändern Sie die Profileinstellungen](/account/profile-settings)
- [Finden Sie sich in der Web-App zurecht](/account/navigate-web-app)

---
{
  "articleId": "hc-mobile-share",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Datei vom Telefon teilen",
  "summary": "Erstellen Sie auf iPhone oder Android einen geschützten dosya-Link. Prüfen Sie die gespeicherten Regeln und übergeben Sie die URL über den Teilen-Dialog an eine andere App.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts und apps/api/src/lib/share/create.ts geprüft. Produktiv wurde kein aktiver Link erstellt oder versendet.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "vom Telefon teilen",
    "mobiler Freigabelink",
    "Datei mobil senden",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
Die dosya-App für iPhone und Android erstellt zuerst eine URL mit Zugriffsregeln. Erst die abschließende Aktion **Teilen** übergibt sie an den Teilen-Dialog. Nachrichten, Mail oder eine andere gewählte App erhält einen Link und keine zweite Dateikopie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Mobil teilen: dosya-Dateiaktion Share, Linkregeln und Teilen-Dialog von iPhone oder Android." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen Sie die geschützte URL in dosya, bevor Sie eine Unterhaltung oder Ziel-App zum Weitergeben wählen. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen und Auswahl

Ihre Rolle benötigt **Freigabelinks erstellen**. Die Datei muss in einem für Sie zugänglichen Teil des Workspaces liegen. Ein Admin kann Freigabelinks deaktivieren, mindestens acht Passwortzeichen verlangen oder die Gültigkeit begrenzen. Mit einem kostenlosen Tarif dürfen Ersteller fünf aktive Links haben. Eine länger angeforderte Gültigkeit wird auf sieben Tage verkürzt.

Der mobile Tab **Freigabelink** bietet **1 Stunde**, **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage**, **Datum auswählen** und **Nie**. Die Standardgültigkeit des Workspaces ist vorausgewählt. Gibt es keine, beginnt die App bei sieben Tagen. Die maximale Gültigkeit des Workspaces oder die Grenze des kostenlosen Tarifs können die gespeicherte Gültigkeit gegenüber Ihrer Auswahl verkürzen.

Optional gibt es **Mit Passwort schützen**, **Nur ansehen, keine Downloads**, **Fotometadaten entfernen** und **Download-Obergrenze**. Die Obergrenze muss eine ganze Zahl ab 1 sein. Reiner Lesezugriff blendet Downloads aus und zeigt kleinere Bildvorschauen. Bildschirminhalte lassen sich dennoch erfassen.

## Schritte

1. Öffnen Sie die gewünschte Datei oder den Ordner in der mobilen App und wählen Sie **Teilen**.
2. Lassen Sie **Freigabelink** ausgewählt. Nutzen Sie **Per E-Mail senden** nur, wenn dosya selbst E-Mails senden soll.
3. Wählen Sie unter **Gültig bis** eine Vorgabe, **Datum auswählen** oder **Nie**. Prüfen Sie vor Änderungen den angezeigten Workspace-Standard.
4. Aktivieren Sie den passenden Schutz. Bei **Mit Passwort schützen** sind mindestens acht Zeichen nötig, bei **Download-Obergrenze** eine ganze Zahl ab 1.
5. Wählen Sie **Link erstellen**. Warten Sie auf **Link ist aktiv** mit der Zusammenfassung von Gültigkeit, Passwort, Lesezugriff und Metadaten.
6. Nutzen Sie **Kopieren**, um die URL selbst einzufügen. Scannen Sie den QR-Code zur persönlichen Übergabe oder öffnen Sie mit **Teilen** den Teilen-Dialog.
7. Wählen Sie dort App und Empfänger. Ein Abbruch lässt den dosya-Link aktiv, auch wenn keine Nachricht versendet wurde.
8. Wählen Sie **Fertig**, nachdem die Ziel-App die URL angenommen hat.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Verfügbarkeitsseite mit getrennten App-Downloads für iPhone und Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Derselbe Linkablauf ist in den veröffentlichten iPhone- und Android-Clients verfügbar. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn die Erstellung abgelehnt wird

- **Geben Sie ein Passwort ein oder deaktivieren Sie die Passwortsperre.** erscheint bei aktiviertem Schutz und leerem Wert. Bei kürzeren Werten erscheint **Das Passwort muss mindestens 8 Zeichen lang sein.**
- **Das Downloadlimit muss eine ganze Zahl ab 1 sein.** lehnt null, Dezimalzahlen und nicht numerischen Text ab.
- **Wählen Sie ein Enddatum für den Freigabelink oder eine der Voreinstellungen.** heißt, dass die Kalenderauswahl kein gespeichertes Datum hat.
- **Share links are disabled for this workspace** erfordert eine Änderung der Freigaberegeln durch einen Admin.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** bedeutet: Die Erstellung wurde vor dem Öffnen des Teilen-Dialogs gestoppt.

## Erwartetes Ergebnis

dosya zeigt **Link ist aktiv**. Die Ziel-App erhält dieselbe URL, die neben dem QR-Code steht. Empfänger erhalten nur den Zugriff, den die gespeicherten Gültigkeits-, Passwort-, Download- und Metadatenregeln erlauben.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Passwort hinzufügen](/sharing/password-link)
- [Nicht verfügbare Links prüfen](/sharing/unavailable-link)

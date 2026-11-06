---
{
  "articleId": "hc-share-change-expiry",
  "locale": "de",
  "revision": 1,
  "title": "Gültigkeit eines Freigabelinks verlängern oder verkürzen",
  "summary": "Ändern Sie mobil die Gültigkeit eines nicht widerrufenen Links, auch nach Ende der Gültigkeit. Die URL bleibt gleich. Gültigkeitsgrenzen von Workspace und Free-Tarif gelten.",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/shares/[id].tsx, apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/apply-update.ts geprüft. Kein Link in Produktion bearbeitet.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "Freigabelink-Gültigkeit ändern",
    "Frist eines Freigabelinks",
    "Dateifreigabe verlängern",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
Die native dosya-App kann jeden nicht widerrufenen Link direkt ändern, auch einen abgelaufenen. Eine neue gespeicherte Gültigkeit behält Token und versandte URL und gilt sofort. Die aktuelle Web-Seite Freigabe zeigt die Frist, bietet aber diesen Editor nicht.

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="Gültigkeit im mobilen Linkdetail ändern: Ändern öffnen, neue Frist wählen und speichern." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ändern Sie die Gültigkeit am vorhandenen Eintrag. Jede schon versandte Kopie der URL folgt dann der gespeicherten Frist. <a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wer den Link bearbeiten darf

Öffnen Sie auf iPhone oder Android **Freigaben** → **Meine Freigaben** und den Link. Wer den Link erstellt hat, benötigt **Eigene Freigabelinks ansehen**. Mit **Alle Freigabelinks ansehen** darf ein berechtigtes Mitglied fremde Links bearbeiten. Das Ziel muss im erlaubten Workspace-Bereich bleiben. Bei widerrufenen Links ist **Ändern** nicht verfügbar. Ein alter Client erhält bei Änderung **This link has been revoked and can no longer be changed**.

Zur Wahl stehen **1 Stunde**, **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage**, **Datum auswählen** und **Nie**. Ein eigener Zeitpunkt muss beim Speichern mindestens eine Minute und höchstens 3.650 Tage in der Zukunft liegen. Die Workspace-Höchstfrist kürzt längere Werte ohne Hinweis, auch **Nie**. Im Free-Tarif gilt ab Bearbeitung höchstens eine Gültigkeit von sieben Tagen.

## Schritte

1. Öffnen Sie mobil **Freigaben** und den Link, dessen Gültigkeit Sie ändern möchten.
2. Prüfen Sie Dateiname und bisherigen Wert unter **Gültig bis**.
3. Tippen Sie auf **Ändern**. Nutzen Sie in **Link bearbeiten** die Auswahl **Gültig bis**.
4. Wählen Sie eine Vorgabe. Für einen genauen Termin wählen Sie **Datum auswählen**, setzen das Kalenderdatum und prüfen **Gültig bis einschließlich ...**.
5. Prüfen Sie Warnungen zu weiteren Änderungen. Gültigkeit allein entfernt kein Passwort und ändert weder benannte Empfänger noch reine Ansicht.
6. Tippen Sie auf **Speichern**. Bei Erfolg erscheint **Freigabelink aktualisiert** und der Editor schließt.
7. Öffnen Sie die Details erneut und lesen Sie die gespeicherte Gültigkeit. Verlassen Sie sich auf diesen Wert statt auf angefordertes **Nie** oder ein fernes Datum, das Tarif- oder Workspace-Grenzen kürzen können.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Freigabelink-Übersicht mit Status und Gültigkeit zum Finden eines nicht widerrufenen Links vor mobiler Bearbeitung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht unterscheidet aktive, bald ablaufende, abgelaufene und widerrufene Einträge. Abgelaufene bleiben bearbeitbar. Widerrufene sind endgültig beendet. <a href="/screenshots/share-links-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wirkung für Empfänger

Eine verlängerte aktive Gültigkeit lässt dieselbe URL länger funktionieren. Mit einer neuen, zukünftigen Gültigkeit lässt sich dieselbe abgelaufene, nicht widerrufene URL reaktivieren. Es entsteht kein Ersatzlink. Eine verkürzte Gültigkeit beendet den Zugriff aller Personen mit URL, sobald sie endet. **Nie** entfernt die Gültigkeit nur, wenn Workspace und Tarif es erlauben. Die Änderung versendet keine neue E-Mail und benachrichtigt keine externen Empfänger. Teilen Sie erhebliche Änderungen der Gültigkeit selbst mit.

Bei unvollständigem Kalender erscheint **Wählen Sie das Gültigkeitsdatum.** Vergangene oder zu nahe Zeiten melden **Expiry must be at least a minute in the future**, zu ferne **Expiry cannot be more than 3650 days from now**. Bei **Noch keine Änderungen.** bleibt **Speichern** deaktiviert.

## Erwartetes Ergebnis

Die Details zeigen die endgültig gespeicherte Gültigkeit. Jede vorhandene Kopie der Freigabe-URL folgt dieser Frist. Die Adresse bleibt gleich, und es entsteht kein neuer Link.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Passwort hinzufügen](/sharing/password-link)

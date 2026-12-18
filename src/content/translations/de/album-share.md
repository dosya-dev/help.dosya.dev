---
{
  "articleId": "hc-album-share",
  "locale": "de",
  "revision": 1,
  "title": "Ein Album mit dem Team oder per Link teilen",
  "summary": "Workspace-Mitgliedern Zugriff als Betrachter, Mitwirkender oder Editor auf ein Album geben oder einen öffentlichen Albumlink mit Passwort, Gültigkeit und Kommentaren senden.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* und apps/desktop/src/renderer/pages/album/AlbumLayout.tsx quellengeprüft. Die öffentliche Albumseite für Besucher und der Zeitpunkt der Kommentar-E-Mails wurden in der Produktion nicht ausprobiert.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "Album teilen",
    "Albumlink",
    "Fotos mit der Familie teilen",
    "Album-Berechtigungen",
    "Mitwirkender",
    "Album-Kommentare",
    "Albumlink widerrufen"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Ein Album lässt sich auf zwei Arten teilen. Mitglieder Ihres Workspaces können eine Rolle darin bekommen und finden es unter **Mit mir geteilt**. Personen außerhalb des Workspaces können es über einen Link öffnen, sofern Links im Workspace eingeschaltet sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Vier Schritte: Teilen in einem Album öffnen, Mitglieder und Rollen wählen, einen Link erstellen und prüfen, wer Zugriff hat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mitglieder sehen das Album in dosya. Über einen Link können Personen außerhalb des Workspaces es ansehen. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Rollen für Mitglieder

- **Betrachter:** sieht das Album und seine Fotos.
- **Mitwirkender:** kann zusätzlich Fotos hinzufügen und in das Album hochladen.
- **Editor:** kann es zusätzlich umbenennen, die Albumart ändern, Fotos entfernen, Beschriftungen schreiben und es teilen.

Nur der Inhaber kann das Album löschen. Inhaber und Admins des Workspaces sehen das private Album eines anderen Mitglieds nicht. Teilen ist der einzige Weg, es ihnen zu zeigen.

## Schritte

1. Öffnen Sie das Album und wählen Sie **Teilen**. Dafür müssen Sie Inhaber oder Editor des Albums sein.
2. Schalten Sie **Alle in diesem Workspace** ein, um mit allen Mitgliedern zu teilen, oder haken Sie die gewünschten Mitglieder an.
3. Geben Sie jeder Person eine Rolle: **Betrachter**, **Mitwirkender** oder **Editor**.
4. Speichern Sie und prüfen Sie die Albumkarte. Sie zeigt jetzt „Geteilt“ und die Zahl der Personen.
5. Bitten Sie eine Person, **Alben** zu öffnen und **Mit mir geteilt** zu wählen.
6. Prüfen Sie, dass sie das Album mit der vorgesehenen Rolle sieht, etwa dass ein Betrachter keine Schaltfläche **Fotos hinzufügen** hat.

Ein Album lässt sich mit bis zu 100 Einträgen teilen. Kann Ihre Rolle die Mitgliederliste nicht sehen, weist der Dialog darauf hin. Mit allen im Workspace teilen können Sie trotzdem.

## Per Link teilen

Erlaubt der Workspace Albumlinks, sehen Inhaber und Editoren, die Freigabelinks erstellen dürfen, im Menü **⋯** des Albums den Eintrag **Per Link teilen…**. Im Dialog **Album per Link teilen** wählen Sie:

- **Downloads erlauben** oder **Nur ansehen**
- ein **Passwort** und eine Dauer unter **Gültig bis**, von 1 Stunde bis 90 Tage oder unbegrenzt
- eine **Download-Obergrenze**
- **Fotometadaten entfernen**, standardmäßig eingeschaltet. Es entfernt Kamera- und Standortangaben aus Downloads
- **Orte anzeigen**, das nur bei ausgeschalteter Metadatenentfernung möglich ist
- **Kommentare** und **Herzen** von Besuchern sowie **Mich über neue Kommentare informieren**

Jeder Link hat **Link kopieren**, **QR-Code** und **Link widerrufen**. Ein widerrufener Link lässt sich nicht wieder einschalten. Ein Album kann gleichzeitig 20 Links haben. **Link-Aktivität** listet Kommentare. **Besucher sperren** verbirgt die Kommentare eines Besuchers vor allen anderen, ohne ihn zu benachrichtigen. E-Mails zu Kommentaren kommen pro Album höchstens einmal pro Stunde.

Liegt der Ordner des Albums unter Gelöscht, pausieren seine Links, bis der Ordner wiederhergestellt ist.

## Erwartetes Ergebnis

Die gewählten Personen sehen das Album mit den passenden Bedienelementen. Der Link öffnet sich nur mit dem Passwort und nur bis zum Ende der festgelegten Gültigkeit.

## Weitere Anleitungen

- [Alben erstellen und verwalten](/files/album-create)
- [Freigabelink widerrufen](/sharing/revoke-link)

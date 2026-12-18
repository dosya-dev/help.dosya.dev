---
{
  "articleId": "hc-website-badge",
  "locale": "de",
  "revision": 1,
  "title": "Das Badge „Backed up with dosya.dev“ auf Ihrer Website einbinden",
  "summary": "In Integrationen ein helles, dunkles oder automatisches Badge wählen, den HTML-Code kopieren und in den Footer einer Website mit WordPress, Squarespace, Wix, Webflow, Shopify oder reinem HTML einfügen.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx und apps/web/src/i18n/messages/en.json quellengeprüft. Die Schritte für die Website-Baukästen stammen aus dem Text der Seite und wurden nicht in jedem Baukasten nachvollzogen.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "Website-Badge",
    "Backed up with dosya Badge",
    "Sicherungs-Badge im Footer",
    "dosya-Badge HTML",
    "Badge in WordPress-Footer einfügen",
    "Vertrauenssiegel Sicherung",
    "dosya-Badge einbetten"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
Das Website-Badge ist ein kleines Bild mit der Aufschrift „Backed up with dosya.dev“, das Sie in den Footer Ihrer Website setzen können. Es zeigt Besuchern, dass die Sicherungen der Website bei dosya liegen. Gedacht ist es für Websites, deren Sicherungen tatsächlich hier gespeichert sind, ob über das WordPress-Plugin, rclone, S3 oder ein anderes Werkzeug.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Vier Schritte: Website-Badge unter Integrationen öffnen, einen Stil wählen, den Code kopieren und das Badge im Footer einer Website." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Bild wird von dosya.dev geladen. Ein eingefügtes Badge bleibt also aktuell, ohne dass Sie etwas ändern müssen. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

Die Sicherungen Ihrer Website sollten bereits zu dosya gehen. Ist das noch nicht so, richten Sie das zuerst ein. Für WordPress siehe [WordPress-Website verbinden](/integrations/wordpress-connect).

Sie brauchen eine Möglichkeit, ein HTML-Schnipsel in Ihren Footer einzufügen. Die meisten Website-Baukästen haben dafür einen Code- oder Einbettungsblock.

## Einen Stil wählen

Die Seite bietet drei Stile. Die Vorschau zeigt, wie das Badge auf einer hellen und auf einer dunklen Seite aussieht.

- **Auto:** folgt der hellen oder dunklen Einstellung Ihrer Besucher. Nutzen Sie diesen Stil, wenn Ihre Website beide Modi hat.
- **Hell:** für helle Footer.
- **Dunkel:** für dunkle Footer.

Das Badge ist 213 × 32 Pixel groß und verlinkt auf dosya.dev. Bitte färben Sie es nicht um und zeichnen Sie es nicht nach.

## Schritte

1. Öffnen Sie in der dosya-Web-App in der Seitenleiste **Integrationen** und wählen Sie die Karte **Website-Badge**.
2. Wählen Sie unter **Stil wählen** **Auto**, **Hell** oder **Dunkel** und prüfen Sie beide Vorschauen.
3. Kopieren Sie unter **Code kopieren** das vollständige HTML-Schnipsel.
4. Wählen Sie unter **Auf der Website einfügen** den Tab für Ihren Baukasten: WordPress, Squarespace, Wix, Webflow, Shopify oder **Eigene HTML-Website**.
5. Folgen Sie den drei kurzen Anweisungen in diesem Tab, um den Code in Ihren Footer einzufügen, und speichern oder veröffentlichen Sie dann.
6. Öffnen Sie Ihre Live-Website, suchen Sie das Badge im Footer und klicken Sie darauf, um zu prüfen, dass sich dosya.dev öffnet.

## Hinweise zu den Baukästen

- **WordPress:** Ein Block-Theme nutzt das Template-Teil Footer mit einem Block Individuelles HTML. Ein klassisches Theme nutzt ein Widget Individuelles HTML in einem Footer-Bereich.
- **Squarespace:** Fügen Sie dem Footer einen Code-Block hinzu und schalten Sie nach dem Einfügen dessen Option Display Source aus.
- **Wix:** Ziehen Sie das Einbettungsfeld nach dem Einfügen in den Footer und stellen Sie die Größe auf 213 × 32 ein.
- **Eigene HTML-Website:** Fügen Sie den Code innerhalb des Footers direkt vor dem schließenden Footer-Tag ein und laden Sie die Änderung hoch oder veröffentlichen Sie sie.

Erscheint das Badge nicht, prüfen Sie, ob das vollständige Schnipsel eingefügt wurde, einschließlich des öffnenden und schließenden Link-Tags. Blockiert Ihre Website Bilder von anderen Domains, erlauben Sie Bilder von dosya.dev.

## Erwartetes Ergebnis

Das Badge steht im gewählten Stil im Footer Ihrer Website, und ein Klick darauf öffnet dosya.dev im Browser.

## Weitere Anleitungen

- [WordPress-Website verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Dateien mit rclone über WebDAV kopieren](/integrations/rclone)
- [Einen S3-kompatiblen Client verbinden](/integrations/s3-connect)

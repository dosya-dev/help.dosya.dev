---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Einen Workspace für Lightroom-Veröffentlichungen wählen",
  "summary": "Verbinden Sie einen Lightroom-Katalog mit dem richtigen dosya-Workspace. Prüfen Sie den Gerätecode und die Berechtigungen für Uploads, Ordner und Freigaben.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung: Am 2026-10-14 lokal anhand von apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua quellengeprüft. Das Verhalten in Produktion wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Workspace wählen",
    "Lightroom Classic einrichten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
Wählen Sie den Workspace auf dosyas Zustimmungsseite im Browser, nicht nach der Verbindung in den Veröffentlichungseinstellungen. Der Lightroom-API-Schlüssel ist fest an den ganzen Workspace gebunden und nicht bearbeitbar. Verbinden Sie erneut, um einen anderen Workspace zu wählen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Vier Schritte: Connect in Lightroom wählen und den Code sichtbar lassen. Als Kontoinhaber anmelden und Browser- und Lightroom-Code vergleichen. Den gewünschten Workspace unter Galerien im Workspace veröffentlichen auswählen. Nach Zulassen zu Lightroom zurückkehren oder den Tab schließen, während die Abfragen weiterlaufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Connect in Lightroom wählen und den passenden Code sichtbar lassen“ und endet mit „Nach Zulassen zu Lightroom zurückkehren oder den Tab schließen, während die Abfragen weiterlaufen“. <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie in Lightroom Classic **Connect**. Lassen Sie den Code `XXXX-XXXX` sichtbar und das Plugin dosyas Zustimmungsseite öffnen.
2. Melden Sie sich als Kontoinhaber an und vergleichen Sie den Browser-Code mit Lightroom. Lehnen Sie die Anfrage ab, wenn jemand anderes Ihnen den Link gegeben hat.
3. Wählen Sie unter **Galerien im Workspace veröffentlichen** genau den gewünschten Workspace. Ist der aktive dosya-Workspace verfügbar, ist er vorausgewählt, sonst die erste Mitgliedschaft.
4. Prüfen Sie, ob Ihre Rolle ohne Ordnerbeschränkung **upload_files**, **create_folders** und **create_share_links** erlaubt. Wählen Sie dann **Zulassen**.
5. Lesen Sie **Zurück zu Lightroom Classic**. Nach **Zulassen** können Sie zu Lightroom zurückkehren oder den Tab schließen. Das Plugin fragt unabhängig alle 3 Sekunden ab und speichert den freigegebenen API-Schlüssel und Workspace-Namen.
6. Wählen Sie unter File → Plug-in Manager die Verbindungsprüfung. Prüfen Sie den Namen des verbundenen Kontos und Workspaces.

Die Anfrage gilt 600 Sekunden und nutzt einen lesbaren Code mit 8 Zeichen. Wählen Sie erneut **Connect** für einen neuen. Bei leerer Workspace-Liste erscheint **Sie haben keinen Workspace zum Veröffentlichen.** Free-Konten dürfen 3 API-Schlüssel halten, alle Konten höchstens 20. Eine Ablehnung wegen der Grenze verweist zum Widerrufen eines ungenutzten API-Schlüssels auf **Settings → API keys**. Ein späterer Workspace-Wechsel erfordert Trennen und erneutes Verbinden.

## Erwartetes Ergebnis

Das Plugin speichert einen API-Schlüssel namens `Lightroom Classic: <device>` und meldet den gewählten Workspace. Beim Veröffentlichen kann es nur innerhalb dessen Berechtigungen Ordner erstellen, Dateien hochladen und Galerielinks erstellen.

## Weitere Anleitungen

- [API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Eine dosya-App wählen](/account/choose-app)

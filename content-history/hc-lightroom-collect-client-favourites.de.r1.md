---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "de",
  "revision": 1,
  "title": "Kundenfavoriten in einer Lightroom-Galerie sammeln",
  "summary": "Testen Sie Kundenidentifikation, Favoriten, Notizen und Absenden in der Galerie. Prüfen Sie danach, ob Lightroom die gespeicherte Auswahl und ihren Status abrufen kann.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Kundenfavoriten sammeln",
    "Lightroom Kundenauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
Mit **Let clients pick favourites** speichert eine dosya-Galerie Favoriten pro namentlich genanntem Kunden. Nutzen Sie einen Testnamen, der später wiedererkennbar ist. Lightroom importiert Namen, aktuelle Auswahl, Absende-Status und Notizen, statt die Originalfotos im Katalog zu verändern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: Die veröffentlichte Galerie privat öffnen und den Empfängerzugriff durchlaufen. Bekannte Fotos favorisieren und gegebenenfalls eine kurze Kundennotiz ergänzen. Die passende veröffentlichte Sammlung wählen und die Kundenauswahl aus dosya synchronisieren. Kundensammlung mit den Testfavoriten vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Die veröffentlichte Galerie privat öffnen und den Empfängerzugriff durchlaufen“ und endet mit „Kundensammlung mit den Testfavoriten vergleichen“. <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Veröffentlichen Sie eine Galerie mit **Let clients pick favourites**. Öffnen Sie den Kundenlink abgemeldet oder privat, um den Empfängerzugriff zu testen.
2. Geben Sie einen eindeutigen Kundennamen und weitere angeforderte Angaben ein. Hat der Link ein Passwort oder eine Empfängerprüfung, schließen Sie diese vor der Fotoauswahl ab.
3. Markieren Sie wenige bekannte Fotos als Favoriten. Ergänzen Sie bei angebotener Funktion eine kurze Notiz. Lightroom zeigt abgerufene Notizen bis 500 UTF-16-Einheiten, bei Kürzung gefolgt von einer Ellipse.
4. Senden Sie die fertige Auswahl über die Galerie ab. Gesendet wird sie als `submitted` gespeichert. Ungesendete Auswahl bleibt `in progress` und lässt sich ebenfalls abrufen.
5. Wählen Sie in Lightroom Classic die passende veröffentlichte dosya-Sammlung und **Library > Plug-in Extras > Sync client selections from dosya**.
6. Lesen Sie **Client selections synced**. Öffnen Sie unter **dosya client selections** die Kundensammlung und vergleichen Sie die enthaltenen Fotos mit den genauen Testfavoriten.

**Besuchergrenze.** Eine Galerie erlaubt höchstens 200 benannte Auswahlkunden. Die nächste Registrierung erhält `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` dosya kann keinen einzelnen Galeriekunden löschen. Veröffentlichen Sie eine neue Galerie, wenn nach Erreichen der Grenze weitere Personen registriert werden müssen.

**Aus Kundensicht.** Galerie und Zugriffsregeln bleiben bestehen. Synchronisieren benachrichtigt den Kunden nicht und sperrt seine Auswahl nicht. Ändert er sie später, ersetzt die nächste Synchronisierung den Inhalt seiner Kundensammlung.

**Grenze bei Fehlern.** Kann eine Galerie nicht gelesen werden, nennt die Abschlussmeldung die Zahl gescheiterter Galerien und den ersten Serverfehler. Ein den ganzen Durchlauf stoppender Authentifizierungs- oder Verbindungsfehler verhindert den Katalog-Schreibvorgang. Beheben Sie ihn, bevor Sie Lightroom als aktuell ansehen.

## Erwartetes Ergebnis

Der Testname erscheint in der Synchronisierungsmeldung. Die zugehörige Lightroom-Sammlung enthält die gewählten Fotos. Die Metadaten unterscheiden gesendete Auswahl und noch laufende Auswahl.

## Weitere Anleitungen

- [Kundenfavoriten aktivieren](/integrations/lightroom-enable-client-favourites)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)

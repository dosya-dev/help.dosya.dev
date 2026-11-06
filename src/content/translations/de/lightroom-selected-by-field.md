---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "de",
  "revision": 1,
  "title": "Ermitteln, wer ein Foto in Lightroom ausgewählt hat",
  "summary": "Synchronisieren Sie die Galerieauswahl und filtern Sie nach Selected by (dosya). Prüfen Sie Kundennamen, Absende-Status und das Entfernen abgewählter Fotos nach erneuter Synchronisierung.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua und apps/lightroom/tests/selections_test.lua quellengeprüft. Die Filterung in Lightroom Library wurde nicht in einem Produktionskatalog erprobt. Begrenzte Quellprüfung am 2026-10-23: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua fasst Namen und Absende-Status aller verbleibenden auswählenden Kunden zusammen und leert Fotometadaten erst, wenn keiner bleibt. Nur den Prüfschritt nach Abwahl korrigiert. Kein Produktionskatalog und keine Galerie geändert.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Selected by Kundenauswahl",
    "Lightroom Kundenauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)** ist ein nur lesbares Plugin-Metadatenfeld, geschrieben von **Sync client selections from dosya**. In Lightroom Library lässt es sich durchsuchen und filtern. Es kann mehrere sortierte, durch Kommas getrennte Kundennamen enthalten.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: bekannte Auswahl synchronisieren, nach Selected by (dosya) filtern, zusammengefassten Status über Kundensammlungen zuordnen und das Entfernen einer Auswahl prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte in Lightroom: bekannte Auswahl synchronisieren, nach Selected by (dosya) filtern, zusammengefassten Status über Kundensammlungen zuordnen und das Entfernen einer Auswahl prüfen. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Veröffentlichen Sie die Sammlung mit aktivierten Favoriten und lassen Sie den Kunden Fotos wählen. Wählen Sie dann **Library → Plug-in Extras → Sync client selections from dosya**.
2. Warten Sie auf **Client selections synced**. Die Meldung muss die gewünschten Galerie- und Kundenzahlen enthalten.
3. Blenden Sie im Lightroom Classic-Modul **Library** die Plugin-Metadaten ein. Wählen Sie **Selected by (dosya)** im Metadatenfilter oder in der Liste durchsuchbarer Felder.
4. Wählen Sie einen Kundenwert. Annas und Bens gemeinsames Foto wird als `Anna, Ben` gespeichert. Nutzen Sie beim Eingrenzen den genauen angezeigten Namen.
5. Lesen Sie **Selection status (dosya)** als Zusammenfassung je Foto: `submitted` heißt, mindestens ein auswählender Kunde hat gesendet; `in progress` heißt, keiner hat gesendet. Ordnen Sie `submitted` nicht jedem Namen zu. Prüfen Sie, in welcher Sammlung **dosya client selections → _gallery_ - _client_** das Foto liegt, um die auswählenden Kunden zu erkennen. Prüfen Sie danach **dosya gallery**.
6. Wählt ein Kunde ein Foto ab, synchronisieren Sie erneut. Es muss seine Kundensammlung verlassen. Namen und Status spiegeln verbleibende auswählende Kunden wider und werden erst geleert, wenn keiner bleibt.

Das Plugin ordnet entfernte Datei-IDs veröffentlichten Fotos zu. Ersatzweise nutzt es die unter `source_ref` gespeicherte Lightroom-Foto-UUID. Kundennamen sind Besuchereingaben, keine authentifizierten dosya-Konten. Die Kundensammlungen erhalten die einzelne Auswahlzuordnung, obwohl **Selection status (dosya)** alle auswählenden Kunden zu einem Wert zusammenfasst.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Ermitteln auswählender Kunden: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Ermitteln auswählender Kunden: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Library-Filter zeigt die aktuell vom benannten Kunden gewählten Fotos. Kundensammlungen ordnen jede Auswahl zu. Der Fotostatus folgt der Regel „mindestens einer gesendet“. Eine spätere Synchronisierung entfernt Metadaten für nicht mehr bestehende Auswahl.

Bleibt das Feld nach erfolgreicher Synchronisierung leer, prüfen Sie die Zugehörigkeit des Fotos zur synchronisierten veröffentlichten Sammlung. Lesefehler einer Galerie stehen in der Abschlussmeldung. **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** bedeutet, dass nichts geändert wurde.

## Weitere Anleitungen

- [Kundenfavoriten aktivieren](/integrations/lightroom-enable-client-favourites)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)

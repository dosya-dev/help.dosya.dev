---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "de",
  "revision": 1,
  "title": "Ungültige Namen bei der Desktop-Synchronisierung korrigieren",
  "summary": "Entscheiden Sie anhand des genauen Synchronisierungsfehlers, ob ein Name geändert werden muss. Wiederholen Sie die Übertragung und prüfen Sie den korrigierten Cloud-Pfad.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts und apps/api/src/lib/validation-policy.generated.ts geprüft. Die Behandlung ungültiger Namen wurde im Produktivbetrieb nicht erneut getestet.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "Ungültiger Name bei Desktop-Synchronisierung",
    "Fehlerdetails der Desktop-Synchronisierung",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Ein ungewöhnlicher Name ist nicht automatisch ungültig. Lesen Sie vor dem Umbenennen die genaue Meldung unter **Probleme**. Der Upload-Dienst bereinigt manche Zeichen, und Betriebssysteme haben unterschiedliche lokale Regeln.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Vier Schritte bei ungültigem Namen: betroffene Datei finden, Namen über 255 Zeichen kürzen, Retry für das Paar wählen und Cloud-Ergebnis prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Korrigieren Sie den Namensfehler und beheben Sie die Ursachen aller aufgeführten Fehler. Wählen Sie dann Retry für das Paar und prüfen Sie den Pfad. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Öffnen Sie **Synchronisierung** und die Anzeige **N Dateien nicht synchron**. Die Liste **N Dateien nicht synchronisiert** zeigt Pfad, Server- oder Betriebssystemfehler und **Neuer Versuch folgt** bzw. **Kein neuer Versuch**. Sichern Sie eine Kopie, bevor Sie einen Pfad umbenennen, den andere Programme nutzen.

Der direkte Upload-Endpunkt von dosya entfernt führende und nachfolgende Leerzeichen, ersetzt `/` und `\` durch `_`, entfernt Steuerzeichen und ersetzt die vollständigen Namen `.` oder `..` durch `_`. Bleibt der Name leer, meldet er **file_name is required**. Über 255 Zeichen meldet er **Name too long (max 255)**. Zeichen wie `<`, `>`, doppelte Anführungszeichen und Apostrophe lehnt diese Serverregel nicht generell ab.

## Schritte

1. Öffnen Sie die Fehlerliste des Paars und suchen Sie die nicht synchronisierte Datei. **Wiederholen** gilt für alle aufgeführten Fehler des Paars.
2. Kopieren Sie den vollständigen Pfad und den genauen Fehlertext, bevor Sie über eine Umbenennung entscheiden.
3. Kürzen Sie bei **Name too long (max 255)** den letzten Namen auf höchstens 255 Zeichen. Behalten Sie eine sinnvolle Dateiendung bei.
4. Lehnt das lokale Dateisystem den Namen ab, entfernen Sie nur das im Betriebssystemfehler benannte Zeichen oder Pfadformat. Der korrigierte Name muss im Ordner eindeutig bleiben.
5. Wählen Sie die einzige Schaltfläche **Wiederholen** des Paars erst, wenn alle aufgeführten Fehler für einen neuen Versuch bereit sind. Vermeiden Sie **Leeren**: Es blendet aufgezeichnete Fehler nur aus.
6. Prüfen Sie, ob die Zeile nach der Übertragung verschwindet. Kontrollieren Sie den korrigierten Cloud-Pfad, die Dateigröße und den lesbaren Inhalt.

Normalerweise wird eine betroffene Datei bis zu fünfmal erneut versucht. Danach markiert die Liste sie mit **Kein neuer Versuch**. Viele Namen anhand einer allgemeinen Kompatibilitätsliste zu ändern, kann unnötige Änderungen oder Namenskonflikte erzeugen. Korrigieren Sie zuerst einen typischen Pfad.

## Erwartetes Ergebnis

Die korrigierte Datei wird unter dem gewünschten eindeutigen Namen hochgeladen und verschwindet aus der Fehlerliste. Das lokale Original bleibt unter seinem neuen Namen verfügbar. Andere Dateien bleiben unverändert.

Tritt bei der umbenannten Datei weiter ein Fehler auf, notieren Sie den neuen genauen Fehlertext. Ein Trennzeichen kann bereits bereinigt sein. Berechtigungs-, Namenskonflikt-, Pfadlängen- oder Dateisperrfehler brauchen dagegen eine andere Lösung.

## Weitere Anleitungen

- [Synchronisierungsfehler prüfen](/desktop/sync-issues)
- [Konflikte lösen](/desktop/sync-conflicts)


---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "de",
  "revision": 1,
  "title": "Das dosya-Plugin für Lightroom Classic installieren",
  "summary": "Installieren Sie das dosya-Plugin über Adobe Exchange oder als ZIP in Lightroom Classic. Stimmen Sie im Browser zu und prüfen Sie den Workspace. Diese Anleitung enthält Voraussetzungen, Updates und Hinweise zum Trennen der Verbindung.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Der Adobe-Exchange-Eintrag (https://exchange.adobe.com/apps/cc/206096) wurde nach Adobes Freigabe am 2026-10-22 ergänzt. Quellprüfung am 2026-10-14; kein Produktionskonto und keine native Clientinstallation verwendet. Produktangaben anhand von src/lib/lightroom-integration.ts; src/pages/integration/lightroom.astro; apps/lightroom/scripts/build.sh; apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaUI.lua; apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua; apps/lightroom/tests/account_test.lua; apps/lightroom/tests/errors_test.lua; apps/api/src/lib/lightroom/connect.ts; apps/api/src/pages/api/lightroom/connect/poll.ts; apps/api/src/pages/api/lightroom/connect/decide.ts; apps/api/src/lib/lightroom/repo.ts; apps/api/src/lib/share/create.ts; apps/lightroom/tests/static_test.lua; apps/lightroom/tests/final_fix_test.lua; apps/api/src/pages/api/lightroom/connect/start.ts; apps/api/src/pages/api/lightroom/connection.ts geprüft. Externen Clientablauf anhand von https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html geprüft. Helle und dunkle Ablaufdiagramme zeigen dokumentierte Bedienelemente und Ergebnisse, keine UI-Aufnahmen.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Classic Plugin installieren",
    "dosya.lrplugin installieren",
    "Plug-in Manager",
    "Lightroom Verbindung nicht mehr gültig",
    "Lightroom Classic ab Version 10",
    "Adobe Exchange Installation"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Installieren Sie das kostenlose **dosya.dev**-Plugin in **Lightroom Classic ab Version 10** unter macOS oder Windows. Es steht auf Adobe Exchange und als dasselbe Plugin im ZIP bereit. Installieren Sie es über einen dieser Wege und geben Sie die Verbindung danach im Browser frei. Die Cloud-App Lightroom wird nicht unterstützt.

## Über Adobe Exchange installieren

Öffnen Sie den offiziellen [dosya-Eintrag für Lightroom Classic auf Adobe Exchange](https://exchange.adobe.com/apps/cc/206096) und installieren Sie das kostenlose Plugin. Die Creative Cloud-Desktop-App installiert es für Lightroom Classic. Sie müssen keinen Ordner entpacken oder von Hand hinzufügen. War Lightroom Classic offen, starten Sie es neu. Fahren Sie dann unten mit Schritt 2 fort.

## Alternativ aus dem ZIP installieren

Laden Sie [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) von dosya herunter. Die veröffentlichte Fassung ist **0.1.0**. Entpacken Sie sie und verschieben Sie `dosya.lrplugin` in einen festen, lesbaren lokalen Ordner, etwa einen Lightroom-Plugin-Ordner im eigenen Kontoordner. Lightroom führt das Plugin dort aus. Späteres Verschieben oder Löschen macht den installierten Eintrag unbrauchbar. Wählen Sie den entpackten Ordner, nicht ZIP oder Lua-Datei. Der Entwicklungsordner im Repository heißt `.lrdevplugin`, das veröffentlichte Plugin nutzt `.lrplugin`.

Sie brauchen ein dosya-Konto und einen Workspace, in dem Ihre Mitgliedschaft **Dateien hochladen**, **Ordner erstellen** und **Freigabelinks erstellen** erlaubt. Eine auf einen Ordner beschränkte Mitgliedschaft kann diese workspaceweite Verbindung nicht freigeben. Das Plugin nutzt Ihren bestehenden Speichertarif und fügt keinen Adobe-Speicher hinzu. Free erlaubt höchstens **5 aktive Freigabelinks** und Galerielinks für höchstens **7 Tage**. Bezahlte Tarife heben diese Linkgrenzen auf. Speicher und Workspace-Uploadrichtlinien gelten weiterhin für Fotos und Originale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Lightroom-Installation: dosya.lrplugin entpacken, in Plug-in Manager hinzufügen, Browser-Code freigeben und Workspace prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fügen Sie den freigegebenen Ordner vor Connect... hinzu. Check connection bestätigt danach Konto und Ziel-Workspace. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Plugin hinzufügen und verbinden

1. Bei ZIP-Installation: Wählen Sie in Lightroom Classic **File → Plug-in Manager**, klicken Sie auf **Add**, suchen Sie `dosya.lrplugin` und wählen Sie den Ordner. Bei Adobe Exchange genügt **File → Plug-in Manager**.
2. Wählen Sie **dosya.dev** in der Liste installierter Plugins. Prüfen Sie den Statusbereich und aktivieren Sie das Plugin, falls Lightroom es deaktiviert hat. Der dosya-Bereich sollte **dosya account** mit zunächst **Not connected**, **Connect...**, **Check connection** und **Disconnect** zeigen.
3. Klicken Sie auf **Connect...**. Lightroom zeigt **Connect to dosya** und **Waiting for approval in your browser, code …**. Im Browser öffnet sich dosyas Zustimmungsseite. Melden Sie sich dort an. Prüfen Sie, ob Sie diese Anfrage gerade gestartet haben, vergleichen Sie den Code und wählen Sie den Galerie-Workspace. Geben Sie nur diese Anfrage frei. Ihr dosya-Passwort gehört in den Browser, nie ins Plugin.
4. Lassen Sie Lightroom beim Warten offen. Die Anfrage gilt **10 Minuten**; normalerweise wird alle **3 Sekunden** abgefragt. Abbrechen oder Ablehnen beendet den Versuch. Bei Erfolg erscheinen **Connected to dosya** und **Connected as …, workspace …**.
5. Klicken Sie auf **Check connection**. Bei Erfolg erscheint **dosya connection works**; Konto, Workspace und Speichernutzung werden neu angezeigt. Korrigieren Sie einen falschen Workspace vor dem Veröffentlichen.

Die Zustimmung erstellt einen eigenen, für den API-Zugriff aktivierten API-Schlüssel mit Vollzugriff, der fest an den freigegebenen Workspace gebunden ist. Er zählt zur API-Schlüssel-Grenze Ihres Kontos und hat kein eingestelltes Gültigkeitsende. Lightroom speichert das Geheimnis über seinen Passwortdienst. Nicht geheime Verbindungsangaben bleiben in den Plugin-Einstellungen. Der API-Schlüssel erweitert keine Rollenberechtigung. Fügen Sie hier keinen anderen API-Schlüssel von Hand ein.

## Ergebnis prüfen

Schließen Sie den Plug-in Manager und öffnen Sie ihn erneut. Wählen Sie **dosya.dev** und führen Sie **Check connection** noch einmal aus. Konto und Workspace sollten weiterhin stimmen. Installation und Freigabe erstellen allein noch keine Fotogalerie.

Prüfen Sie das Veröffentlichen separat: Richten Sie unter **Publish Services** einen **dosya.dev**-Veröffentlichungsdienst ein. Erstellen Sie eine veröffentlichte Sammlung zum Testen, fügen Sie ein nicht vertrauliches Foto hinzu und wählen Sie **Publish**. Prüfen Sie Datei und Galerie in diesem Workspace. Der zweite Dienst **dosya Archive (originals)** archiviert Originale und XMP-Begleitdateien. Er sichert weder Lightroom-Katalog noch Bearbeitungsverlauf. Behalten Sie Ihre übliche Katalogsicherung.

## Installations- oder Verbindungsfehler beheben

| Anzeige | Nächster Schritt |
| --- | --- |
| dosya fehlt im Plug-in Manager | Prüfen Sie Lightroom Classic. Warten Sie nach Adobe Exchange, bis Creative Cloud die Installation abgeschlossen hat, und starten Sie Classic neu. Entpacken Sie bei ZIP-Installation das Archiv und fügen Sie den tatsächlichen Ordner `dosya.lrplugin` hinzu. Wurde er verschoben, fügen Sie seinen neuen festen Pfad hinzu. |
| **The connection request expired. Start again.** | Wählen Sie Connect... für einen neuen Code und stimmen Sie innerhalb von zehn Minuten zu. Verwenden Sie den alten Browser-Tab nicht erneut. |
| **The connection was declined in the browser.** | Starten Sie nur neu, wenn Sie diese Workspace-Verbindung beabsichtigt haben. |
| **This connection request was already used. Start again.** | Starten Sie in Lightroom eine neue Anfrage. Die Freigabe ist einmalig. |
| API-Schlüssel-Grenze erreicht | Widerrufen Sie unter **Profil → API-Schlüssel** einen ungenutzten API-Schlüssel oder prüfen Sie die Tarifgrenze. Verbinden Sie sich erneut. Browser und Plugin erklären die Grenze. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Prüfen Sie, ob der Widerruf beabsichtigt war, und verbinden Sie sich erneut. Eine gescheiterte authentifizierte Prüfung entfernt das veraltete lokale Geheimnis. |
| **Could not reach dosya securely (…)** | Prüfen Sie Systemuhr, Zertifikatsvertrauen, URL-/Netzwerkfilter und HTTPS-Verbindung. Umgehen Sie keine Zertifikatsprüfung. |
| **Network problem talking to dosya (…)** | Stellen Sie die Verbindung wieder her und versuchen Sie es erneut. Vorübergehende Abfragefehler werden bis zum Gültigkeitsende wiederholt. Zertifikatsfehler müssen behoben werden. |

Aktivieren Sie unter **dosya troubleshooting** mit **Write a debug log (keys and passwords are never written)** ein Diagnoseprotokoll. Nennen Sie bei einer Meldung den genauen Fehler sowie Plugin- und Classic-Version. Geben Sie kein API-Schlüssel-Geheimnis weiter.

## Aktualisieren, deaktivieren oder entfernen

Im Plugin gibt es keinen Updater. Aktualisieren oder entfernen Sie eine Installation von Adobe Exchange über Creative Cloud. Bei ZIP-Installation laden Sie ein neues offizielles ZIP herunter, beenden Sie aktive Veröffentlichungs- oder Archivaufträge und schließen Sie Classic. Ersetzen Sie den installierten Ordner am selben Pfad durch den neu entpackten. Öffnen Sie Lightroom und prüfen Sie Version und Check connection. Die Toolkit-Kennung bleibt gleich. Eine Neuinstallation des Plugin-Codes widerruft weder die Verbindung noch entfernt sie Online-Dateien. Behalten Sie das alte Plugin, bis das neue funktioniert.

Das Deaktivieren oder Entfernen des Eintrags stoppt die Plugin-Ausführung in Lightroom, widerruft aber keinen serverseitigen API-Schlüssel. Trennen Sie die Verbindung vollständig, indem Sie zuerst **Disconnect** wählen. Die Bestätigung lautet **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** Ist das Plugin offline, vergisst es den lokalen API-Schlüssel auch dann, wenn das Löschen auf dem Server scheitert. Widerrufen Sie diesen API-Schlüssel in dosya, sobald die Verbindung wiederhergestellt ist. Verwalten Sie bestehende Galerien und Links separat, um sie offline zu nehmen. Durch Löschen des lokalen Plugin-Ordners werden diese Dateien nicht gelöscht.

## Erwartetes Ergebnis

Classic lädt das veröffentlichte Plugin. Check connection erkennt den gewünschten dosya-Workspace. Veröffentlichung und Originalarchivierung bleiben separate Aktionen, die Sie erst nach dieser Installationsprüfung starten.

## Weitere Anleitungen

- [Einen Lightroom-Veröffentlichungsdienst einrichten](/integrations/lightroom-configure-publish-service)
- [Eine dosya-App wählen](/account/choose-app)

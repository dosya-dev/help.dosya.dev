---
{
  "articleId": "hc-web-command-search",
  "locale": "de",
  "revision": 1,
  "title": "dosya mit Command-K oder Ctrl-K durchsuchen",
  "summary": "Öffnen Sie die globale Suche per Tastatur. Finden Sie Dateien, Einstellungen, Integrationen und Hilfe. Wählen Sie die richtige Ergebnisgruppe und behalten Sie den Workspace-Kontext im Blick.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 anhand von apps/web/src/components/layout/global-search.tsx und aktuellen Komponententests geprüft: Kurzbefehle, Dateiabfragen ab zwei Zeichen, Ergebnislimits, Tastaturverhalten, Workspace-Wechsel, zuletzt genutzte Ziele und Hilfecenter-Links. Keine Suchabfrage im Produktivbetrieb gesendet.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "Command K Suche",
    "Ctrl K Suche",
    "dosya globale Suche",
    "Cloud-Dateien suchen",
    "Einstellungen finden",
    "Hilfecenter durchsuchen"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
Das große Kopfzeilenfeld **Dateien, Einstellungen, Integrationen, Hilfe suchen** ist die globale dosya-Suche. Fokussieren Sie es mit **Command-K** unter macOS oder **Ctrl-K** unter Windows und Linux. Mit `/` öffnen Sie dasselbe Feld, wenn der Cursor nicht in einem anderen Eingabefeld steht.

Die globale Suche bündelt Ziele, Integrationen, Hilfeartikel sowie Datei- und Ordnertreffer aus dem aktiven Workspace. Das kleinere Feld **Dateien suchen …** auf der Dateiseite grenzt dagegen die aktuelle Dateien-Ansicht ein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Globale Suche per Tastatur: Kurzbefehl, Suchtext, gruppierte Treffer und Prüfung des geöffneten Ziels." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Kopfzeilensuche per Tastatur. Beachten Sie, zu welcher Ergebnisgruppe ein Treffer gehört und prüfen Sie vor dem Öffnen einer Datei den aktiven Workspace. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Per Tastatur suchen

1. Prüfen Sie bei Dateien und Ordnern den aktiven Workspace. Die Treffer stammen aus diesem Workspace.
2. Drücken Sie **Command-K** oder **Ctrl-K**. Nutzen Sie `/` nur, wenn der Fokus weder in einem Feld noch in einem Rich-Text-Editor liegt.
3. Geben Sie mindestens **zwei Zeichen** ein, um die verzögerte Datei- und Ordnerabfrage zu starten. dosya wartet nach der letzten Eingabe 250 Millisekunden.
4. Lesen Sie die Gruppenüberschriften: **Dateien und Ordner**, **Wechseln zu**, **Integrationen** und **Hilfe**. Ein sehr gut passendes Ziel kann als ausgewählter oberster Treffer erscheinen.
5. Navigieren Sie mit Pfeil nach unten oder oben und drücken Sie Enter. Oder wählen Sie eine Zeile mit dem Zeiger. Nutzen Sie **Alle ansehen** bei Datei- oder Hilfetreffern, wenn die kurze Liste nicht reicht.
6. Prüfen Sie nach der Navigation Ziel, Workspace, Ordner oder Hilfecenter-Adresse. Mit **Escape** schließen Sie die Liste, ohne einen Treffer zu öffnen.

## Verhalten der Ergebnisse

Die kompakte Liste zeigt bis zu fünf Datei- und drei Ordnertreffer. **Alle ansehen** bei Dateitreffern öffnet die vollständige Suchseite mit demselben Suchtext. Hilfetreffer öffnen help.dosya.dev in einem eigenen Browsertab. **Alle ansehen** bei Hilfe öffnet die vollständige Trefferliste des Hilfecenters.

Ohne Suchtext zeigt das Feld zuletzt genutzte Ziele des angemeldeten Kontos im aktiven Workspace, ausgenommen Hilfe. Gewählte Dateien, Ordner, Einstellungen und Integrationen werden dort vermerkt. Hilfeartikel kommen nicht in diese Liste.

Ist keine Zeile gewählt, öffnet Enter `/search` mit dem Suchtext. Ist ein besonders passender Treffer vorausgewählt, öffnet Enter ihn stattdessen. Pfeiltasten wechseln vom letzten zum ersten Eintrag und umgekehrt.

Ein Workspace-Wechsel leert die Suche, schließt das Menü, entfernt alte Dateitreffer und macht laufende Anfragen ungültig. So erscheint keine verspätete Antwort des vorherigen Workspaces unter dem neuen.

## Erwartetes Ergebnis

Der Kurzbefehl fokussiert die globale Suche. Die Liste trennt Treffer nach Zweck. Das gewählte Ergebnis öffnet sich im richtigen Workspace oder externen Hilfecenter-Tab.

## Fehlerbehebung

**Bei einem Zeichen erscheinen keine Dateitreffer.** Geben Sie mindestens zwei Zeichen ein. Statische Ziele können früher erscheinen. Die Datei-API wird unter dieser Schwelle nicht abgefragt.

**Beim Textbearbeiten öffnet der Kurzbefehl die Suche nicht.** Command-K und Ctrl-K bleiben im Rich-Text-Feld dessen Linkbefehl vorbehalten. Klicken Sie außerhalb des Editors oder direkt auf das Kopfzeilenfeld.

**Die Meldung lautet „Dateien ließen sich nicht durchsuchen“.** Einstellungen, Integrationen und lokal geladene Hilfetreffer können weiter erscheinen. Prüfen Sie die Verbindung und versuchen Sie es erneut. Scheitert die Workspace-Abfrage weiter, nutzen Sie die vollständige Dateisuche.

**Eine bekannte Datei fehlt.** Prüfen Sie zuerst den Workspace. Globale Dateitreffer beachten Mitgliedschaft und Sichtbarkeitsregeln. Sie führen private Inhalte verschiedener Workspaces nicht zusammen.

**Enter öffnete eine Seite statt der Suchliste.** Ein gut passender Treffer war gewählt. Wechseln Sie mit Pfeil nach unten zu einer anderen Zeile, wählen Sie **Alle ansehen** oder präzisieren Sie die Suche.

## Weitere Anleitungen

- [Dateien im richtigen Workspace suchen](/files/search-files)
- [Nach einem vollständigen Dateinamen suchen](/files/search-exact-file-name)
- [In der Web-App zurechtfinden](/account/navigate-web-app)
- [Bild in der Web-App bearbeiten](/files/edit-image)

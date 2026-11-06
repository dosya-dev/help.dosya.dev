---
{
  "articleId": "hc-extension-permissions",
  "locale": "de",
  "revision": 1,
  "title": "Browserberechtigungen von Save to dosya verstehen",
  "summary": "Prüfen Sie Kontozugriff, feste Browserberechtigungen und die Bildabfrage je Website, bevor Sie entscheiden, welchen Zugriff Sie zulassen.",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/extension/wxt.config.ts, src/lib/manifest-hooks.ts, permissions.ts, popup/components/PermissionBanner.tsx und apps/web/src/pages/connect/extension.tsx geprüft: Installationsberechtigungen, optionale Ursprungszugriffe und Einwilligungsgrenzen. Nur lokale Repository-Belege; keine produktive Anfrage. Gezielte Quellprüfung am 2026-10-23: apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx übergibt das gesamte angezeigte patterns-Array an apps/extension/src/lib/permissions.ts requestOrigins. Allow fragt alle angezeigten Ursprungsadressen gemeinsam an. Not now entfernt die gesamte gespeicherte Liste. Keine produktive Berechtigungsanfrage. Gezielte Bildprüfung am 2026-10-23: Vorhandene Ablaufkarte extension-permissions-workflow-map-2026-10-14.webp geprüft. Nur Alttext und Bildunterschrift an die tatsächlichen vier Felder zu Verwaltung, Websitezugriff, Funktionsabgleich und gespeichertem Ergebnis angeglichen. Bild unverändert.",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "Berechtigungen von Save to dosya",
    "Websitezugriff der Browser-Erweiterung",
    "activeTab-Berechtigung",
    "optionale Hostberechtigung",
    "Datenschutz der Erweiterung"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosya nutzt drei Zugriffsarten: nötige Browserfähigkeiten, Kontoeinwilligung bei Dosya und optionalen Bildhost-Zugriff bei blockiertem Speichern. Prüfen Sie sie getrennt. Eine Zustimmung gewährt nicht unbemerkt die beiden anderen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="Vier Felder: Browser-Erweiterungsverwaltung öffnen, Websitezugriff und Berechtigungen vor der Aktivierung prüfen, mit den gewünschten Aufnahmefunktionen abgleichen und Ansicht zur Kontrolle gespeicherter Einstellungen erneut öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Browser-Erweiterungsverwaltung. Prüfen Sie Websitezugriff und Berechtigungen vor der Aktivierung und gleichen Sie sie mit den gewünschten Aufnahmefunktionen ab. Öffnen Sie die Ansicht erneut, um das gespeicherte Ergebnis zu prüfen. <a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Browserfähigkeiten der veröffentlichten Erweiterung

Das Manifest fragt diese Fähigkeiten für bestimmte Produktfunktionen an:

| Browserberechtigung | Verwendung durch Save to dosya |
| --- | --- |
| **activeTab** und **scripting** | Markierten Text lesen oder den sichtbaren Seitenausschnitt aufnehmen, nachdem Sie die Erweiterung im aktiven Tab aufrufen. |
| **contextMenus** | Aktionen für Bild, Textauswahl oder sichtbaren Screenshot hinzufügen. |
| **storage** und **unlimitedStorage** | Autorisierung, Zielwahl, aufgenommene Daten und Wiederholungswarteschlange im Browser aufbewahren. |
| **identity** | Geschützte Dosya-Autorisierungsübergabe abschließen, sofern der Browser diese API unterstützt. |
| **notifications** | Fertige Speichervorgänge und Fehler auf Plattformen mit Erweiterungsbenachrichtigungen melden. |
| **alarms** | Wartende Uploads minütlich prüfen und stündlich bereinigen. |
| **offscreen** | Chromium-Uploads außerhalb des Popups weiterlaufen lassen. Firefox lädt direkt im Hintergrund hoch, Safari nutzt seinen unterstützten Ersatzweg. |

Erforderliche Netzwerk-Ursprungsadressen sind `https://api.dosya.dev/*` und `https://app.dosya.dev/*`. Das Store-Paket entfernt pauschalen Websitezugriff aus den Hostberechtigungen bei der Installation. Der Zugriff auf andere `http`- oder `https`-Adressen ist optional und wird nur für den betroffenen Host angefragt, wenn ein Bild sonst nicht abrufbar ist.

Firefox-Builds benötigen Firefox 140 oder neuer. Die Store-Offenlegung nennt Authentifizierungsinformationen und Websiteinhalte, weil die Erweiterung ihr Sitzungs-Token behält und nur die von Ihnen zum Speichern gewählten Seiteninhalte hochlädt.

## Umfang der Kontoeinwilligung

**Sign in with dosya** öffnet die Kontoseite **Verbindung von „In dosya speichern“ für [browser]**. **Zulassen** erstellt eine Browser-Erweiterungssitzung, die Folgendes erlaubt:

- Dateien in zugängliche Ordner speichern;
- Ordner erstellen, sofern Ihre Workspace-Rolle dies erlaubt;
- einen Freigabelink für eine von der Erweiterung gespeicherte Datei erstellen.

Diese beschränkte Verbindung kann keine Dateien löschen, umbenennen oder verschieben. Sie ändert keine Kontoeinstellungen, verwaltet keine Teammitgliedschaften und steuert keine Abrechnung. Widerrufen Sie die Browsersitzung später unter **Profil → Sitzungen**, wenn diese Installation keinen Kontozugriff mehr haben soll.

## Wann die Websiteabfrage erscheint

Textauswahl und sichtbarer Screenshot nutzen die durch Klick oder Kurzbefehl erteilte Freigabe für den aktiven Tab. Sie benötigen keinen dauerhaften Zugriff auf alle Websites.

Bilder können auf einer anderen Ursprungsadresse liegen als die anzeigende Seite. Sind Hintergrundanfrage und Ersatzabruf über die Seite blockiert, bleibt die Fehlerzeile erhalten. Das Popup nennt alle gespeicherten blockierten Bildhosts durch Kommas getrennt in dieser Meldung:

> „A site blocked saving an image. Allow dosya to read images from [hosts]?“

Prüfen Sie alle Hosts, bevor Sie **Allow** wählen. Diese Aktion fragt sämtliche angezeigten HTTP(S)-Ursprungsmuster in einer Browser-Berechtigungsanfrage gemeinsam an und wiederholt danach automatisch blockierte Zeilen mit passenden Bild-Ursprungsadressen. **Not now** verwirft die gesamte gespeicherte Liste. Ihre Fehlerzeilen bleiben für eine gezielte Wiederholung erhalten. Der Zugriff auf angezeigte Ursprungsadressen autorisiert keine fremden Domains.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Verbundenes Erweiterungs-Popup: Screenshot und Textauswahl nutzen aktiven Tab-Zugriff, Bildspeichern beginnt über den Rechtsklickhinweis." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Die beiden Popup-Aktionen nutzen den bewusst aktivierten Tab. Die separate Bildaktion kann eine eng auf Hosts begrenzte Anfrage auslösen. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Aktuellen Zugriff prüfen

1. Wählen Sie in der Browser-Erweiterungsverwaltung **Save to dosya**.
2. Prüfen Sie Berechtigungen oder Websitezugriff. Browsertexte variieren. Jede manuell freigegebene Website sollte einem bekannten Bildhost entsprechen.
3. Vergleichen Sie beide erforderlichen Dosya-Dienst-Ursprungsadressen mit optionalen Websiteadressen.
4. Prüfen Sie unter **Profil → Sitzungen** in Dosya, ob die Erweiterungssitzung zu dieser Browserinstallation gehört.

Entfernen Sie nicht mehr benötigten optionalen Websitezugriff. Bei späteren Bildern dieses Hosts kann der Abruf erneut scheitern und die Option **Allow** wieder erscheinen. Ohne beide Dosya-Dienstadressen sind Anmeldung und Uploads blockiert. Neuverbinden funktioniert erst nach erneuter Browserfreigabe.

## Erwartetes Ergebnis

Der Browser behält Zugriff auf die Dosya-App- und -API-Ursprungsadressen. Jede weitere freigegebene Adresse hat einen bekannten Zweck beim Speichern von Bildern. Die Kontositzung bleibt auf Speichern, Ordnererstellung und Freigaben einzelner Dateien beschränkt.

## Fehlerbehebung bei Berechtigungsfehlern

**Das Popup meldet dosya needs permission to reach api.dosya.dev to save files.** Bestätigen Sie die Browserabfrage für beide offiziellen Dosya-Ursprungsadressen und wählen Sie erneut **Sign in with dosya**.

**Eine Aufnahme meldet This page cannot be captured.** Nutzen Sie eine normale Website. Browsereinstellungen, Erweiterungsstores, interne URLs und manche gesperrten Dokumente erlauben keine eingefügten Erweiterungsskripte oder Aufnahme des sichtbaren Tabs.

**Das Bildbanner kehrt nach Allow zurück.** Prüfen Sie, ob der Host das Bild noch liefert und der Browser die Websiteberechtigung gespeichert hat. Ein anderes CDN kann das Bild liefern. Eine geänderte Quelle erfordert womöglich eine eigene Entscheidung.

**Eine Datei erreicht Dosya, aber die Ordnererstellung scheitert.** Der Browserzugriff funktioniert, der Workspace-Rolle fehlt **Ordner erstellen**. Bitten Sie einen Admin, den Ordner zu erstellen oder die Rolle anzupassen.

## Verwandte Anleitungen

- [Save to dosya installieren und verbinden](/extension/install-and-connect)
- [Verweigerte Seitenberechtigung beheben](/extension/extension-page-permission-denied)
- [Aktive Sitzungen prüfen](/account/sessions)

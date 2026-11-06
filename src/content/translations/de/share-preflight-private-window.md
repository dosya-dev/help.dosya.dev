---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink vor Versand im privaten Fenster testen",
  "summary": "Testen Sie ohne Konto- oder Zugriffs-Cookies. Erfüllen Sie Prüfungen in Serverreihenfolge und kontrollieren Sie Gültigkeit, Identität, Vorschau und Downloads vor Versand.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal anhand von src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts geprüft. Produktionsbereitstellung nicht verifiziert.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "Freigabelink im privaten Fenster testen",
    "Versand und Nutzung von Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Ein privates Fenster simuliert einen neuen Empfängerbesuch ohne dosya-Anmeldung und ohne vorhandene Freigabe-Cookies. Testen Sie die genaue endgültige URL, nachdem alle Zugriffsregeln gesetzt sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Vier Schritte: aktive URL kopieren, zuerst E-Mail und dann Passwort bestätigen, reine Ansicht oder Download prüfen und ohne alte Cookies erneut testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testen Sie den genauen Empfängerweg im frischen Browser, samt Prüfreihenfolge und Download-Regeln, bevor Sie die vorhandene URL senden. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Kopieren Sie den genauen Link aus der Erstellung oder von **Freigabe**. Er muss aktiv sein. Ein widerrufenes Token lässt sich nie wiederverwenden.
2. Öffnen Sie ein privates oder Inkognito-Fenster und fügen Sie die vollständige `/s/<token>`-URL ein. Melden Sie sich nicht an: Öffentliche Freigaben brauchen kein dosya-Konto.
3. Folgen Sie der Serverreihenfolge: Bei beschränkten Freigabelinks bestätigen Sie zuerst die eingeladene E-Mail mit dem sechsstelligen Code. Bei Passwortsperre folgt **Unlock**. Eine vollständige Sperre verbirgt vorher die Dateimetadaten.
4. Vergleichen Sie Dateiname oder Bündel-/Ordnertitel, verfügbare Größe, Typ, Gültigkeitsangabe und Aufrufzähler mit den geplanten Freigabeeinstellungen.
5. Öffnen Sie Beispielinhalte und navigieren Sie durch Ordner oder Bündelraster. Reine Ansichtslinks zeigen **View only** ohne Download-Aktion. Herunterladbare Elemente zeigen **Download · size** oder **Download all · size**.
6. Schließen Sie das private Fenster, öffnen Sie ein neues und wiederholen Sie die wichtige Prüfung ohne alte Cookies. Senden Sie danach dieselbe getestete URL und jedes Passwort getrennt.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Freigabebestätigung mit kopiertem endgültigem Link zum Test im privaten Fenster." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Testen Sie genau die URL aus der Erstellung. Ein neu erstellter doppelter Link hat unabhängige Regeln und Analysedaten. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die genaue endgültige URL funktioniert im frischen Browser, zeigt nur gewünschte Inhalte und setzt Empfänger-, Passwort-, Gültigkeits- und Download-Einstellungen durch.

**Empfängerfreigabe und Passwort-Entsperr-Cookies gelten 30 Minuten. Ein neuer privater Besuch nutzt diese nicht erneut.**
**Sichtbare Inhalte lassen sich auch bei deaktivierten Downloads aufnehmen.**

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Zustellung prüfen](/sharing/audit-delivery)

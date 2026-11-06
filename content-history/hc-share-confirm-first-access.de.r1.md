---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "de",
  "revision": 1,
  "title": "Ersten Aufruf anhand der Linkanalyse prüfen",
  "summary": "Prüfen Sie in der Linkanalyse, ob ein erster Aufruf erfolgt ist. Verwechseln Sie Besucherhash, Empfängerbestätigung und Download-Zeile nicht mit einem personenbezogenen Zugriffsnachweis.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts geprüft. Produktionsbereitstellung nicht verifiziert.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "ersten Zugriff auf Freigabelink bestätigen",
    "Zustellung und Nutzung von Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
Die Analyse unterscheidet erste Aufrufe, Downloads und die Bestätigung von Empfängern. Nutzen Sie für jede Frage den passenden Beleg: Einzelne Ereigniszeilen lassen sich keiner benannten eingeladenen Adresse zuordnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Vier Schritte: Analyse auf Inhaberseite öffnen, Zeitraum wählen, Bestätigung beschränkter Empfänger prüfen und anonyme Ereignisse keiner Person zuordnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie verfügbare dosya-Belege, um Zugriffe zu prüfen. Unterscheiden Sie die Bestätigung eingeladener Adressen von anonymen Aufruf- und Download-Zeilen. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Freigabe** → **Von mir** und wählen Sie den Link. Die Analyse ist eine Inhaberansicht; Empfänger sehen diese Zähler auf Workspace-Ebene nicht.
2. Wählen Sie unter **Zugriffe im Verlauf** **7 T.**, **30 T.** oder **90 T.**. Ein erster öffentlicher Aufruf sollte binnen einer Minute erscheinen. Ein weiterer Besuch von derselben gehashten IP zählt nicht erneut als erster Aufruf.
3. Prüfen Sie bei einem öffentlichen Link die neueste **Geöffnet**-Zeile, den Zeitpunkt, die undurchsichtige achtstellige Besucherkennung, das bekannte Land und die Gerätebezeichnung. Kein Feld identifiziert eine Person.
4. Prüfen Sie bei einem beschränkten Link unter **Eingeladen** den Status **Verifiziert**. Der Zeitstempel belegt die Einmalcode-Bestätigung einer eingeladenen Adresse, nicht den Zeitpunkt jedes Aufrufs.
5. Ordnen Sie kein einzelnes **Geöffnet**- oder **Heruntergeladen**-Ereignis einer eingeladenen Adresse zu. Der Ereignistabelle fehlt ein Empfängerfeld. Das Empfängerfreigabe-Cookie benennt die bestätigte Adresse nicht.
6. Vergleichen Sie die erwartete Zeit und den Kanal in einem separaten Gespräch mit dem Empfänger. Sichern Sie bei ungeklärter Aktivität die sichtbaren Zeilen und widerrufen Sie den Link.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Freigabebestätigung zum Kopieren der genauen URL, die der gewünschte Empfänger erhält." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Bewahren Sie die erstellte URL mit dem Zustellbeleg auf. Vergleichen Sie die Analyse genau dieses Links auf Inhaberseite mit der Empfängerbestätigung. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein passender erster Aufruf oder eine Bestätigung erscheint. Der Nachweis eines benannten Empfängers bleibt von anonymen Zugriffsereignissen und Download-Zahlen getrennt.

Die Oberfläche lädt die neuesten 25 Ereigniszeilen. **Angezeigte Ereignisse: N von Gesamtzahl** zeigt, wenn ältere Zeilen außerhalb der aktuellen Tabelle liegen.
Land beruht nur auf geladenen Ereignissen und kann **Unbekannt** sein.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Zustellung prüfen](/sharing/audit-delivery)

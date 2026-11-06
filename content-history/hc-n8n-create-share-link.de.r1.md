---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "de",
  "revision": 1,
  "title": "Einen n8n-Dateiablauf mit dosya-Freigabelink erstellen",
  "summary": "Erstellen Sie in n8n einen Dateiablauf mit der ID eines vorherigen dosya-Elements und testen Sie eine Eingabe. Vermeiden Sie doppelte Links nach einem ungewissen Netzwerkergebnis.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts, apps/api/src/lib/share/create.ts quellengeprüft. n8n-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n Freigabelink erstellen",
    "n8n Dateiablauf für Freigabelinks",
    "dosya-n8n-Integration",
    "n8n Cloud-Dateien freigeben"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Ein vollständiger n8n-Dateiablauf erhält oder erstellt ein dosya-Element, übergibt dessen stabile ID an **Share Link → Create** und nutzt die zurückgegebene URL. Der Freigabeschritt gewährt Zugriff. Er lädt selbst weder Bytes hoch noch benachrichtigt er Empfänger.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Vier Schritte: frühere dosya-ID zuordnen, Linkoptionen festlegen, einmal manuell testen und das Ergebnis abgemeldet prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: frühere dosya-ID zuordnen, Linkoptionen festlegen, einmal manuell testen und das Ergebnis abgemeldet prüfen. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Beginnen Sie mit einem nicht vertraulichen Element. Verwenden Sie für eine hochgeladene Datei `id` aus dem vorherigen dosya-Node, für einen Ordner dessen `fld_…`-Ausgabe.
2. Fügen Sie **Create Share Link** hinzu und wählen Sie **Share Link → Create**. Ordnen Sie das Ziel anhand der ID zu, statt ein veraltetes Editorbeispiel zu wählen.
3. Legen Sie **Access Code**, **Expires In Days** und **View Only** passend für den Empfänger fest. Der Zugangscode muss mindestens 8 Zeichen haben. `0` Tage verwendet den Workspace-Standard.
4. Verbinden Sie einen nachgelagerten Versand nur mit der Ausgabe `url`. Behalten Sie `id` zur späteren Linkverwaltung und `expires_at`, wenn Empfänger eine Frist brauchen.
5. Testen Sie den Dateiablauf einmal manuell. Bei Erfolg entsteht ein echter aktiver Link. Wiederholen Sie den Test nicht mehrfach. Durch Deaktivieren des Dateiablaufs wird der Link nicht entfernt.
6. Prüfen Sie den Link abgemeldet. Aktivieren Sie danach den Dateiablauf. Prüfen Sie beim ersten Live-Durchlauf genau einen erwarteten Link pro Eingabe, bevor Sie die Menge erhöhen.

Das mitgelieferte Beispiel **Store and share a PDF** liefert `file_id`, `name`, `share_url` und `expires_at` aus einem Upload-Node, auf den **Create Share Link** folgt. Fügen Sie E-Mail oder Webhook-Antwort separat hinzu, wenn jemand die URL erhalten soll.


## Erwartetes Ergebnis

Jede angenommene Eingabe trifft die gewünschte dosya-Ressource und liefert eine geprüfte öffentliche URL mit dem eingerichteten wirksamen Zugriff. Der Versandschritt erhält diese URL erst nach erfolgreicher Erstellung.

Der Node wiederholt 429 automatisch bis zu drei Gesamtversuchen, wenn die Wartezeit höchstens 30 Sekunden beträgt. Nach Zeitüberschreitung, 502, 503 oder 504 wiederholt er Freigabelinkerstellung bewusst nicht: Die erste Anfrage könnte bereits einen Link erstellt haben. Prüfen Sie dosya vor manueller Wiederholung.

## Weitere Anleitungen

- [n8n-Freigabelink-Node einrichten](/integrations/n8n-create-share-link-node)
- [n8n verbinden](/integrations/n8n-connect)

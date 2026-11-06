---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Zugangsdaten in n8n erstellen",
  "summary": "Erstellen Sie eigene REST-Zugangsdaten mit Vollzugriff. Speichern Sie das einmalige Geheimnis in n8n und ordnen Sie typische Testergebnisse ein, ohne Ihr Passwort offenzulegen.",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/README.md, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/kv-cache.ts quellengeprüft. Simulierte Pakettests, Zugangsdatenverträge und Cache-Verhalten bei Widerruf geprüft. Keinen API-Schlüssel erstellt und die Produktions-API nicht aufgerufen.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n Zugangsdaten erstellen",
    "Zapier- und n8n-Automation",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
Der dosya-Community-Node hat ein Pflichtfeld für Zugangsdaten: **API Key**. Es speichert ein dosya-`dos_…`-Token als Passwortwert, sendet es als `Authorization: Bearer` nur an `https://api.dosya.dev` und testet mit `GET /api/me`.

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="Von eigenen dosya-REST-Zugangsdaten bis zum Speichern und Testen als dosya.dev-API-Zugangsdaten in n8n." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>API-Zugangsdaten erstellen, den einmaligen Wert kopieren und in das einzige Geheimnisfeld der n8n-Zugangsdaten einfügen. <a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Erstellen der Zugangsdaten

- Installieren oder wählen Sie zuerst den Community-Node `n8n-nodes-dosya`. Das Repository-Paket hat Version **0.1.1** und wurde mit n8n **2.42** (`n8n-workflow` 2.42.4) und Node.js **22** gebaut und getestet.
- Nutzen Sie eigene, nach n8n benannte API-Zugangsdaten, damit die Rotation andere Werkzeuge nicht unterbricht. Der Free-Tarif erlaubt **3** API-Schlüssel pro Person, jedes Konto höchstens **20**. Abgelaufene zählen bis zum Widerruf mit.
- Bereiten Sie den verschlüsselten n8n-Zugangsdaten-Speicher vor Erstellung vor. dosya zeigt den vollständigen API-Schlüssel nur einmal.
- Der aktuelle Node braucht **Vollzugriff** für alle Operationen. Nur lesende Zugangsdaten können sich authentifizieren, scheitern aber an der Testregel. Mit reinem Upload-Zugriff bestehen Sie weder den Kontotest noch Leseoperationen.

## Schritte

1. Öffnen Sie in dosya das Kontomenü, **Profil**, **API-Schlüssel** und **API-Schlüssel erstellen**.
2. Geben Sie unter **Verwendungszweck** einen erkennbaren Namen wie `n8n production uploads` ein, höchstens **64 Zeichen**.
3. Wählen Sie unter **Mögliche Aktionen** **Vollzugriff**. Setzen Sie unter **Einschränkungen und Gültigkeit** → **Protokolle** die Option **Nur ausgewählte** und markieren Sie **REST-API**.
4. Binden Sie die Zugangsdaten bei Bedarf an einen **Workspace**. Lassen Sie den Ordneranker leer: Er funktioniert nur über WebDAV und S3. Der n8n-REST-Node lehnt ihn ab.
5. Setzen Sie passende Gültigkeit, IP-, Zeit- und Nutzungsgrenzen für den n8n-Host. Workspace-Bindung begrenzt den Zugriff, erweitert aber nicht die Rolle des Inhabers.
6. Wählen Sie **Schlüssel erstellen**. Kopieren Sie das vollständige Token aus **Neuer Schlüssel: _Name_** und speichern Sie es vor **Fertig** privat.
7. Erstellen Sie in n8n Zugangsdaten vom Typ **dosya.dev API**. Fügen Sie das Token unter **API Key** ein, niemals Ihr dosya-Kontopasswort.
8. Speichern Sie und führen Sie den n8n-Zugangsdaten-Test aus. Er ruft sofort `https://api.dosya.dev/api/me` auf und sendet die Node-Version in `User-Agent`.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="dosya-Zapier-Übersicht zur Abgrenzung der Zapier-Einrichtung von den dosya.dev-API-Zugangsdaten des n8n-Community-Nodes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Diese Zapier-Oberfläche erstellt kein n8n-Geheimnis. Erstellen Sie den REST-API-Schlüssel im Profil und speichern Sie ihn in **dosya.dev API**-Zugangsdaten. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

n8n meldet einen erfolgreichen Zugangsdaten-Test. Die gespeicherten Zugangsdaten stehen dosya-Nodes zur Verfügung. Der Test bestätigt, dass der API-Schlüssel angenommen wird und Vollzugriff hat; er belegt jedoch nicht, dass jede Aktion in jedem Workspace, Ordner, Tarif oder mit jeder Mitgliedsrolle möglich ist.

Die dosya-Zeile zeigt Name, **Vollzugriff**, **REST-API**, Bereich, Gültigkeit und letzte Nutzung. n8n speichert das Geheimnis. dosya behält nur eine Teilkennung und kann das vollständige Token nicht erneut zeigen.

## Genaue Fehler und Behebung

| Ergebnis | Änderung |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | Ersatz mit Vollzugriff erstellen. Änderungen in n8n erweitern vorhandene Zugangsdaten nicht. |
| **dosya.dev did not accept the API key** | Auf abgeschnittenes, widerrufenes oder abgelaufenes Token prüfen. Bei verlorenem Einmalwert Ersatz erstellen. |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | Ohne Ordneranker neu erstellen. Workspace-Bindung ist mit diesem Node möglich. |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | Vor Erstellung ungenutzten oder abgelaufenen API-Schlüssel widerrufen. |
| **Maximum of 20 API keys reached** | Veraltete Zugangsdaten aus der Kontoliste entfernen. |
| **Name must be 64 characters or less** | **Verwendungszweck** kürzen und erneut senden. |

Widerruf ist endgültig. Erfolgreiche API-Schlüsselabfragen können bis zu **5 Minuten** im Cache bleiben, einschließlich einer **30 Sekunden** langen Schicht im Worker-Isolat. Erstellen und prüfen Sie zuerst den Ersatz. Aktualisieren Sie betroffene Dateiabläufe, widerrufen Sie die alte Zeile und testen Sie nach fünf Minuten erneut. Ersetzen Sie in Protokollen, Screenshots oder Ablaufdaten offengelegte Token, statt nur die Kopie zu löschen.

## Weitere Anleitungen

- [Zapier verbinden](/integrations/zapier)
- [n8n verbinden](/integrations/n8n-connect)

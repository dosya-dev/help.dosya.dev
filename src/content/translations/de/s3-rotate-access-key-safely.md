---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "de",
  "revision": 1,
  "title": "S3-Zugangsdaten ohne Unterbrechung austauschen",
  "summary": "Erstellen Sie einen API-Schlüssel und aktivieren Sie S3. Sichern Sie das einmalige Geheimnis. Stellen Sie die Clients um. Testen Sie sie. Widerrufen Sie danach den alten API-Schlüssel.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/web/src/lib/api-keys.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten. Die begrenzte Korrektur zum Widerrufscache wurde am 2026-10-22 anhand von apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts und gezielten API-Schlüssel-/Cache-Tests quellengeprüft. Das Prüfdatum des Gesamtartikels bleibt unverändert. Keine Produktionszugangsdaten verwendet.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 Zugangsdaten sicher austauschen",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
S3-Zugangsdaten gehören zu einem dosya-API-Schlüssel und lassen sich dort nicht neu erzeugen. Erstellen Sie einen weiteren API-Schlüssel. Aktivieren und testen Sie dessen S3-Zugangsdaten. Stellen Sie die Clients um und widerrufen Sie erst dann den alten Eintrag.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="Vier Schritte: Übernehmen Sie die Beschränkungen des alten API-Schlüssels für Workspace, Ordner, Zugriffsumfang und Grenzen. Erstellen Sie einen Ersatz, aktivieren Sie S3 und sichern Sie Zugriffsschlüssel-ID sowie den einmal sichtbaren geheimen Zugriffsschlüssel. Stellen Sie alle Clients um und prüfen Sie eine erlaubte Anfrage. Widerrufen Sie danach den alten API-Schlüssel und prüfen Sie, ob Anfragen mit seiner Zugriffsschlüssel-ID abgelehnt werden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: alte API-Schlüssel-Beschränkungen mit Workspace, Ordner, Zugriffsumfang und Grenzen übernehmen. Ersatz erstellen, S3 aktivieren, Zugriffs-ID und einmaligen geheimen Zugriffsschlüssel sichern. Jeden Client umstellen und eine erlaubte Anfrage prüfen. Alten API-Schlüssel danach widerrufen und Ablehnung seiner Zugriffs-ID prüfen. <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Erfassen Sie jede Nutzung der alten Zugriffsschlüssel-ID. Notieren Sie API-Zugriffsumfang, S3-Protokoll, Workspace-/Ordneranker, IP-Bereiche, aktive Zeiten, Gültigkeit und Nutzungsgrenzen. **Einstellungen duplizieren** kopiert sichtbare Beschränkungen. Nutzungsgrenzen sind aber zunächst leer und die Gültigkeit steht wieder auf **Läuft nie ab**.

Der neue geheime S3-Zugriffsschlüssel mit 40 Zeichen erscheint nur einmal. Speichern Sie ihn in der Geheimnisverwaltung des Clients, nicht in Befehlszeilen, Screenshots oder Tickets.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel**, klappen Sie den alten API-Schlüssel auf und wählen Sie **Einstellungen duplizieren**.
2. Geben Sie dem neuen API-Schlüssel einen Namen für diesen Austausch. Stellen Sie nötige Nutzungsgrenzen und Gültigkeit wieder her. Lassen Sie **S3-Gateway** aktiv und wählen Sie **Schlüssel erstellen**.
3. Klappen Sie die neue Zeile auf und wählen Sie **Aktivieren**. Sichern Sie **Zugriffsschlüssel-ID**, **Geheimer Zugriffsschlüssel**, Endpunkt und Region aus **S3-Zugangsdaten**.
4. Testen Sie das neue Paar mit einem Client und einer erlaubten Aktion im gewünschten Workspace oder Präfix.
5. Ersetzen Sie das alte Paar in jedem Produktionsclient. Starten oder laden Sie ihn bei Bedarf neu. Prüfen Sie erfolgreiche Anfragen mit dem neuen API-Schlüssel.
6. Wählen Sie in der alten Zeile **Widerrufen** und bestätigen Sie den nicht rückgängig machbaren Dialog. Prüfen Sie mit harmlosen Anfragen die Ablehnung der alten S3-ID durch **InvalidAccessKeyId**. Beachten Sie das unten genannte Cache-Zeitfenster.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zum Austausch von S3-Zugangsdaten ohne Unterbrechung: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Austausch von S3-Zugangsdaten ohne Unterbrechung: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Neue Anfragen nutzen das Ersatzpaar. Das Löschen des alten API-Schlüssels stößt die Invalidierung des normalen API-Schlüssel-Caches und des S3-Zugangsdaten-Caches an. Andere Worker-Isolate oder Edge-Caches können nach der Bestätigung in der Oberfläche noch kurz Anfragen autorisieren. Die Cache-TTL des API-Schlüssels beträgt fünf Minuten. Verwenden Sie den geprüften Ersatz. Senden Sie harmlose Anfragen mit dem alten Paar, bis diese abgelehnt werden. Hält die Überlappung bis zum Testende an, kommt es zu keiner Unterbrechung.

Lässt sich das neue S3-Paar nicht aktivieren, prüfen Sie, ob S3 erlaubt und der API-Schlüssel gültig ist und ob er an einen Workspace gebunden ist, in dem die Rolle S3-Zugriff erlaubt. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** bestätigt, dass der geheime Zugriffsschlüssel nicht am bestehenden API-Schlüssel ausgetauscht werden kann.

## Weitere Anleitungen

- [Mit S3-kompatiblen Werkzeugen verbinden](/integrations/s3-connect)
- [S3-Zugriff prüfen](/troubleshooting/s3)

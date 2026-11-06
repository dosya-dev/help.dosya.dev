---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "de",
  "revision": 1,
  "title": "Protokoll-Zugangsdaten sicher ersetzen",
  "summary": "Duplizieren Sie Protokollbeschränkungen, testen Sie das Ersatzgeheimnis auf der vorgesehenen Schnittstelle, stellen Sie alle Clients um und widerrufen Sie alte Zugangsdaten sicher.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für „Protokoll-Zugangsdaten sicher ersetzen“ anhand der veröffentlichten Implementierung `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts` geprüft. Die Produktionsoberfläche läuft weiter über `apps/web/src/router.tsx` und zugehörige API-Handler. Keine unveröffentlichten Funktionen beschrieben. Begrenzte Widerrufs-Cache-Korrektur am 2026-10-22 anhand von apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts und gezielten API-Schlüssel-/Cache-Tests quellengeprüft. Vollständiges lastReviewed-Datum beibehalten, keine Produktionszugangsdaten genutzt.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "Protokoll-API-Schlüssel ersetzen",
    "Dateiabläufe mit Protokoll-Clients",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
API-Schlüssel lassen sich nicht bearbeiten. Erstellen Sie über **Einstellungen duplizieren** einen eigenen API-Schlüssel, testen Sie das Protokoll, stellen Sie alle Clients um und widerrufen Sie die alte Zeile mit **Widerrufen** endgültig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Prüfen Sie vor dem Duplizieren die bisherigen Beschränkungen und übernehmen Sie die Protokollgrenzen. Kopieren Sie das Ersatzgeheimnis vor dem Schließen und speichern Sie es sicher im Client. Stellen Sie alle Clients um und testen Sie eine zulässige Lese- oder Schreibaktion erneut. Widerrufen Sie den alten API-Schlüssel erst nach einem Nachweis der Migration und prüfen Sie anschließend, dass er abgelehnt wird." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie vor dem Duplizieren die bisherigen Beschränkungen und übernehmen Sie die Protokollgrenzen. Kopieren Sie das Ersatzgeheimnis vor dem Schließen und speichern Sie es sicher im Client. Stellen Sie alle Clients um und testen Sie eine zulässige Lese- oder Schreibaktion erneut. Widerrufen Sie den alten API-Schlüssel erst nach einem Nachweis der Migration und prüfen Sie anschließend, dass er abgelehnt wird. <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Erfassen Sie alle Clients mit alten Zugangsdaten. Prüfen Sie, ob sie `dos_…` über REST, WebDAV oder SFTP nutzen oder ein eigenes S3-Zugangspaar. Das neue Formular kann Umfang, Protokolle, Workspace-/Ordnerbereich, IP-Bereiche und aktive Zeiten übernehmen. Nutzungsgrenzen bleiben leer; die Gültigkeit wird auf **Läuft nie ab** gesetzt. Prüfen Sie beide Einstellungen manuell.

Jedes API-Geheimnis erscheint einmal. S3 erstellt zusätzlich eine 21 Zeichen lange `DOSYA…`-Zugriffsschlüssel-ID und ein 40 Zeichen langes Geheimnis, ebenfalls nur einmal sichtbar.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel**. Klappen Sie die alte Zeile auf. Notieren Sie Beschränkungen und **Zuletzt verwendet**, wählen Sie **Einstellungen duplizieren**.
2. Benennen Sie den Ersatz eindeutig. Prüfen Sie **Mögliche Aktionen** und alles unter **Einschränkungen und Gültigkeit**. Wählen Sie **Schlüssel erstellen**.
3. Kopieren Sie das einmalige Geheimnis in den geschützten Zugangsdaten-Speicher des Clients. Wählen Sie für S3 in der neuen Zeile **Aktivieren** und speichern Sie beide Werte aus **S3-Zugangsdaten**.
4. Testen Sie mit einer erlaubten Lese- oder Schreibaktion, ob Workspace, Ordner, Protokoll, Adresse und Zeitfenster zum neuen API-Schlüssel passen.
5. Stellen Sie alle geplanten Aufgaben und interaktiven Clients um. Testen Sie erneut, nur mit Ersatzzugangsdaten.
6. Öffnen Sie die alte Zeile und wählen Sie **Widerrufen**. Lesen Sie **Alles, was diesen Schlüssel noch nutzt, funktioniert sofort nicht mehr. Das ist nicht rückgängig zu machen.**. Bestätigen Sie erst nach vollständigen Migrationsbelegen.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Referenz zum sicheren Ersetzen von Protokoll-Zugangsdaten: Cyberduck-Verbindung mit dosya-WebDAV-Endpunkt." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Referenz zum sicheren Ersetzen von Protokoll-Zugangsdaten: Cyberduck-Verbindung mit dosya-WebDAV-Endpunkt. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Ersatz authentifiziert innerhalb der vorgesehenen Grenzen. Alle Clients sind umgestellt, und der alte API-Schlüssel ist gelöscht. Durch die Löschung beginnt die Invalidierung des API- und des verknüpften S3-Zugangsdaten-Caches. Andere Worker-Isolate oder Edge-Caches können über die UI-Bestätigung hinaus noch kurz Anfragen autorisieren. Der API-Schlüssel-Cache gilt fünf Minuten. Senden Sie mit den alten Zugangsdaten harmlose Anfragen, bis die Authentifizierung abgelehnt wird. Die UI-Bestätigung allein ist kein Beleg für die abgeschlossene Invalidierung.

Bei Ablehnung von **Schlüssel erstellen** kann die Kontogrenze erreicht sein: allgemein 20 API-Schlüssel, im Free-Tarif gemäß Fair-Use-Regel drei. Widerrufen Sie andere veraltete Zugangsdaten nur nach Prüfung, ob sie ungenutzt sind.

## Weitere Anleitungen

- [WebDAV verbinden](/integrations/webdav)
- [Protokollzugriff begrenzen](/developers/api-key-protocols)

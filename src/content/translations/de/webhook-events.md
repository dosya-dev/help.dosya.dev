---
{
  "articleId": "hc-webhook-events",
  "locale": "de",
  "revision": 1,
  "title": "Webhook-Ereignisabonnements wählen",
  "summary": "Wählen Sie Ereignisse für Upload, Löschen oder Freigabezugriff. Verstehen Sie die Nutzdaten und testen Sie genau die Änderungen, die Ihr Empfänger verarbeiten muss.",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts; apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts; apps/api/src/pages/api/share/[token].ts; apps/api/src/pages/api/share/[token]/download.ts; apps/api/src/pages/api/share/[token]/download-all.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/web/src/pages/integrations/webhooks.tsx; src/pages/developer/api.astro lokal geprüft: akzeptierte Namen, Auswahlbeschriftungen, Nutzdatenfelder, Verhalten bei Änderungen und Zustellungsheader. Nur Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "Webhook-Ereignisse",
    "Datei hochgeladen Webhook",
    "Datei gelöscht Webhook",
    "Freigabe aufgerufen Webhook",
    "Webhook-Nutzdaten"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
dosya meldet einem Endpunkt drei Ereignistypen: `file.uploaded`, `file.deleted` und `share.accessed`. Abonnieren Sie nur Ereignisse, die Ihr Empfänger authentifizieren und verarbeiten kann. Die Auswahl filtert künftige Nachrichten dieses Endpunkts. Frühere Aktivität wird nicht nachgeliefert.

## Bedeutung der Ereignisse

| Ereignis | Auslöser | Felder in `data` |
| --- | --- | --- |
| `file.uploaded` | Neue Datei fertig hochgeladen oder bestehende Datei durch eine neue Version ersetzt, auch über Web-App, CLI, WebDAV, SFTP oder S3-Gateway. | `file_id`, `name`, `size` in Bytes, `folder_id` (gegebenenfalls null), numerische `version` und `is_new_version` |
| `file.deleted` | Datei in den Papierkorb verschoben oder endgültig gelöscht. Beim Löschen eines Ordners entsteht je betroffener Datei im Teilbaum ein Ereignis. | `file_id`, `name` und boolesches `permanent` |
| `share.accessed` | Öffentliche Freigabe angesehen, freigegebene Datei oder Ordnerarchiv heruntergeladen. | `share_id`, `token`, `access_type`, `accessed_at` und zutreffendes `file_id` oder `folder_id` |

`file.uploaded` bedeutet neue Datei oder neue Version. Unterscheiden Sie mit `data.is_new_version`, nicht anhand des Ereignisnamens. `permanent: false` bedeutet Papierkorb, `permanent: true` endgültiges Löschen ohne Wiederherstellung. Freigabezugriff nutzt `access_type` wie `view`, `download` und `download_all`. Ein Aufruf kann Datei, Ordner oder Bündel betreffen.

Das äußere Objekt jeder Nachricht enthält die Ereignis-ID `id`, den Typ `type`, den Erstellungszeitpunkt `created` in Unix-Sekunden, `workspace_id` und `data`. Header wiederholen die Ereigniskennung als `X-Dosya-Event-Id` und den gewählten Namen als `X-Dosya-Event-Type`. Nutzen Sie die äußere `id` als persistenten Deduplizierungsschlüssel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="Entscheidungshilfe für dosya-Webhook-Ereignisse und Prüfung eines Beispiels je abonnierter Nutzdatenart." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie jeden Folgejob einem dokumentierten Ereignis zu. Testen Sie repräsentative Nutzdaten vor produktiven Auswirkungen. <a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie [Integrationen → Webhooks](https://app.dosya.dev/integrations/webhooks) im aktiven Workspace des Endpunkts.
2. Suchen Sie den Endpunkt anhand seiner URL und wählen Sie **Bearbeiten**.
3. Wählen Sie unter **Ereignisse** **Datei hochgeladen**, **Datei gelöscht** oder **Freigabelink aufgerufen**. Mindestens ein Ereignis muss ausgewählt bleiben, sonst erscheint **Wählen Sie mindestens einen Ereignistyp.**
4. Prüfen Sie **Endpunkt-URL**, **Beschreibung** und **Aktiv** im Dialog. Wählen Sie **Speichern**.
5. Prüfen Sie, ob die gewünschten Ereignisnamen als Markierungen auf der Karte erscheinen.

Webhook-Verwaltung erfordert Workspace-Mitgliedschaft und `manage_settings`. REST-Zugangsdaten brauchen dafür **Vollzugriff**. Nicht unterstützte Werte melden in der API `unknown event type: VALUE`, leere Listen `events must be a non-empty array`.

Per REST nutzen Sie `PATCH /api/webhooks/{endpoint_id}`. Senden Sie die vollständige Ersatzliste. `events` beschreibt das gespeicherte Abonnement, kein zusätzliches Element:

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

Nutzen Sie weder `share.created` noch `folder.created` oder `member.joined`. Die aktuelle API akzeptiert diese Webhook-Ereignisse nicht.

## Abonnement mit echten Aktionen prüfen

**Testereignis senden** schickt immer künstliche `file.uploaded`-Nutzdaten mit `data.test: true`, auch wenn der Endpunkt nur andere Ereignisse abonniert. Prüfen Sie damit URL-Erreichbarkeit und Signaturverarbeitung. Führen Sie danach je gewähltem Typ eine harmlose echte Aktion aus:

- Laden Sie eine kleine entbehrliche Datei hoch. Prüfen Sie `is_new_version: false`.
- Laden Sie eine neue Version hoch. Prüfen Sie `is_new_version: true` und die erhöhte Versionsnummer.
- Verschieben Sie die Testdatei in den Papierkorb. Prüfen Sie `permanent: false`. Endgültig löschen nur bei entbehrlichen Testdaten.
- Öffnen Sie eine Testfreigabe und laden Sie sie herunter. Prüfen Sie die Unterscheidung von `view` und `download`.

Öffnen Sie **Zustellungen** auf der Endpunktkarte und gleichen Sie `event_type`, Erstellungszeit, Status und Ereignis-ID mit dem Empfängerprotokoll ab. Der Empfänger sollte Originalbytes authentifizieren, die Ereignis-ID speichern und erst nach zuverlässiger Speicherung 2xx senden. Doppelter Empfang darf keine externe Aktion wiederholen.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Seite, getrennt von der Auswahl eigener Webhook-Ereignisse unter Integrationen und Webhooks." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier-Einrichtung verwaltet eigene Zugangsdaten und Einladungen. Wählen Sie eigene ausgehende Abonnements unter **Integrationen → Webhooks**. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Karte nennt nur nötige Ereignisnamen. Jede kontrollierte Produktaktion erzeugt eine passende signierte Zustellung. Der Empfänger erfasst ihr Ereignis einmal mit dokumentierten Feldern. Nicht gewählte Typen erzeugen keine Zustellung für diesen Endpunkt.

## Weitere Anleitungen

- [Webhook-Endpunkt erstellen](/developers/webhook-create)
- [Webhook-Zustellungsversuche prüfen](/developers/webhook-deliveries)
- [Webhook-Signatur prüfen](/developers/webhook-signatures)

---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "de",
  "revision": 1,
  "title": "Ordner und Präfixe über S3 auflisten",
  "summary": "Listen Sie dosya-Workspaces mit Präfix und Schrägstrich-Trennzeichen auf. Folgen Sie allen Seiten mit bis zu 1.000 Objektschlüsseln. Unterscheiden Sie Dateien von Ordnerpräfixen.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/api/src/lib/s3/operations/list-buckets.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/pages/s3/[...path].ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 Präfixe auflisten",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
Jeder dosya-Workspace entspricht einem S3-Bucket mit der Workspace-ID als Namen. Datei- und Ordnernamen bilden Objektschlüssel. Ein Schrägstrich als Trennzeichen liefert direkte Dateien als Objekte und direkte Ordner als `CommonPrefixes`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="S3: Vier Schritte: genaue Workspace-ID als Bucket statt Anzeigename nutzen. Mit Schrägstrich als Trennzeichen höchstens 1.000 Objektschlüssel pro Seite anfordern. Ein Unterpräfix mit genauer Groß-/Kleinschreibung und abschließendem Schrägstrich wählen. Fortsetzungstokens bis IsTruncated false folgen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3: Vier Schritte: genaue Workspace-ID als Bucket statt Anzeigename nutzen. Mit Schrägstrich als Trennzeichen höchstens 1.000 Objektschlüssel pro Seite anfordern. Ein Unterpräfix mit genauer Groß-/Kleinschreibung und abschließendem Schrägstrich wählen. Fortsetzungstokens bis IsTruncated false folgen. <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Verwenden Sie einen API-Schlüssel mit Lese- oder Vollzugriff und erlaubtem S3. Mit reinem Upload-Zugriff lässt sich der Bucket zur Client-Verbindung auflisten. Die Objektliste liefert jedoch **AccessDenied: API key scope 'upload' cannot list files**. Die Mitgliedsrolle muss S3 und Dateizugriff erlauben.

Ein API-Schlüssel mit Ordneranker beginnt an diesem Ordner als logischem Stamm. Präfixe sind relativ zum Anker. Stellen Sie den ausgeblendeten übergeordneten Pfad nicht voran.

## Schritte

1. Listen Sie Buckets auf. Wählen Sie den genauen Wert `wks_…` des Workspace, niemals seinen Anzeigenamen.
2. Fragen Sie den Stamm mit `delimiter=/` und `max-keys` von höchstens `1000` ab.
3. Unterscheiden Sie `Contents`-Einträge von `CommonPrefixes`. Ein gemeinsames Präfix endet mit `/` und steht für einen dosya-Ordner.
4. Wählen Sie ein Unterpräfix wie `photos/`. Behalten Sie bei der nächsten Liste Groß-/Kleinschreibung und abschließenden Schrägstrich genau bei.
5. Ist `IsTruncated` wahr, übergeben Sie `NextContinuationToken` an die nächste V2-Anfrage. V1-Clients müssen mit `NextMarker` fortfahren.
6. Beenden Sie die Auflistung erst nach der letzten Seite ohne Kürzung. Vergleichen Sie die vollständige Menge mit dem erlaubten Ordner in dosya.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz zum Auflisten von Ordnern und Präfixen über S3: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Auflisten von Ordnern und Präfixen über S3: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client durchläuft den gesamten zugänglichen dosya-Baum und lässt auch nach den ersten 1.000 Ergebnissen keine Einträge aus. Ein genaues Dateipräfix liefert nur diese Datei. Teilnamenspräfixe filtern Elemente derselben Ebene. Ein nicht vorhandenes Präfix liefert eine leere Liste, keinen Rückfall auf den Bucket-Stamm.

Erscheint der Bucket ohne Inhalt, prüfen Sie API-Zugriffsumfang, Dateiberechtigung der Mitgliedsrolle, Regeln für ausgeblendete Dateien und Ordneranker. Ein gebundener API-Schlüssel listet nur seinen Workspace auf.

## Weitere Anleitungen

- [Einen S3-Client verbinden](/integrations/s3-connect)
- [S3-Berechtigungen beschränken](/developers/s3-permissions)

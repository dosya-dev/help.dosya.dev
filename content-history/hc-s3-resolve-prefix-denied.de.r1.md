---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "de",
  "revision": 1,
  "title": "Verweigerten Zugriff auf ein S3-Präfix beheben",
  "summary": "Gleichen Sie Bucket und relatives Präfix mit Workspace-Bindung, Ordneranker, Rollenberechtigungen und Lesezugriff des API-Schlüssels ab, bevor Sie den Zugriff sicher erweitern.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal für S3 anhand von apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts mit der veröffentlichten Implementierung abgeglichen. Die Produktionsoberfläche wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschrieben wird nur veröffentlichtes Verhalten.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 Präfix Zugriff verweigert",
    "S3-kompatible Clients und Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
S3-Zugriff ergibt sich aus dem Zusammenspiel von Protokoll, Zugriffsumfang, Workspace und Ordneranker des API-Schlüssels, der Mitgliedsrolle sowie IP-, Zeitfenster- und Nutzungsgrenzen. Bestehende API-Schlüssel lassen sich nicht für weitergehenden Zugriff bearbeiten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="S3: Prüfen Sie, ob der Bucket zur gebundenen Workspace-ID wks_… gehört. Verwenden Sie Objektschlüssel relativ zum Ordneranker. Zum Auflisten braucht der API-Schlüssel Lese- oder Vollzugriff und die Mitgliedsrolle Leseberechtigung. Duplizieren Sie die Einstellungen nur bei zusätzlichem Zugriff, statt den alten API-Schlüssel zu erweitern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3: Vier Schritte: Bucket mit dem gebundenen Workspace und seiner genauen wks_…-ID abgleichen. Objektschlüssel relativ zum Ordneranker halten. Zum Auflisten Lese- oder Vollzugriff verwenden, auch die Mitgliedsrolle muss Lesen erlauben. Nur für größeren Zugriff Einstellungen duplizieren, den alten API-Schlüssel nicht erweitern. <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Klappen Sie unter **Profil → API-Schlüssel** den API-Schlüssel auf. Lesen Sie **Protokolle**, **Workspace** und gegebenenfalls **Ordner**. Der Ordneranker erscheint als S3-Stamm. Objektschlüssel sind relativ zu diesem Anker.

Häufige Ablehnungen sind **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** und **API key scope 'upload' cannot list files**.

## Schritte

1. Vergleichen Sie den Bucket mit der gebundenen Workspace-ID. Korrigieren Sie den Client bei einem anderen Workspace oder einem Anzeigenamen.
2. Entfernen Sie den übergeordneten Ankerpfad aus dem Präfix. Bei einem Anker `Projects` fragen Sie `2026/report.pdf` statt `Projects/2026/report.pdf` an.
3. Prüfen Sie, ob der Ankerordner noch existiert, nicht im Papierkorb liegt und weiterhin innerhalb der aktuellen Ordnerbeschränkung des Mitglieds liegt.
4. Passen Sie die Aktion an den API-Zugriffsumfang an: Lese- oder Vollzugriff zum Auflisten, Upload- oder Vollzugriff für neue Objekte.
5. Prüfen Sie in der Mitgliedsrolle S3-Zugriff, Dateizugriff zum Auflisten, Upload-Berechtigung zum Schreiben und Ordnererstellung für fehlende Präfixsegmente.
6. Falls wirklich mehr Zugriff nötig ist, wählen Sie **Einstellungen duplizieren**. Setzen Sie die kleinste nötige neue Workspace- oder Ordnergrenze. Erstellen und aktivieren Sie S3-Zugangsdaten. Testen Sie vor dem Widerruf des alten API-Schlüssels erneut.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referenz bei verweigertem Zugriff auf ein S3-Präfix: dosya-S3-Übersicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz bei verweigertem Zugriff auf ein S3-Präfix: dosya-S3-Übersicht. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client kann nur auf den genehmigten Workspace-Unterbaum zugreifen. Für einen anderen Ordneranker ist ein neuer API-Schlüssel nötig. API-Schlüssel lassen sich erstellen und widerrufen, ihr Zugriffsbereich kann jedoch nicht geändert werden.

Für ausschließliches Schreiben kann reiner Upload-Zugriff richtig sein, auch bei verweigerter Liste. Prüfen Sie das neue Objekt in der dosya-Web-App oder mit einer anderen leseberechtigten Identität. Erweitern Sie den Zugriffsumfang der Upload-Zugangsdaten nicht allein zur Bestätigung.

## Weitere Anleitungen

- [Mit S3-kompatiblen Werkzeugen verbinden](/integrations/s3-connect)
- [S3-Zugriff prüfen](/troubleshooting/s3)

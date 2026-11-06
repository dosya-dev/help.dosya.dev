---
{
  "articleId": "hc-share-file-bundle",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien mit einem Link freigeben",
  "summary": "Wählen Sie bis zu 100 Dateien eines Workspaces. Erstellen Sie im Web eine Bündel-URL und prüfen Sie auf der Empfängerseite genau die gewünschte Dateiauswahl.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/access.bundle-lock.unit.test.ts geprüft. Kein Bündel in Produktion erstellt.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "Dateibündel freigeben",
    "mehrere Dateien mit einem Link",
    "Cloud-Dateibündel",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Ein Bündel fasst ausgewählte Dateien unter einer URL und Zugriffsregel zusammen. Erstellen Sie es im Web unter **Dateien**, wenn getrennte Links schwer zu verwalten wären. Mobil lassen sich derzeit nur einzelne Dateien oder Ordner freigeben. Bündel mehrerer Dateien erstellen Sie im Web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Bündel im Web erstellen: mehrere Dateien auswählen, einen Teilen-Dialog öffnen und die Dateiauswahl auf der Empfängerseite prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die vollständige Auswahl, bevor Sie eine einzige Adresse erstellen, die diese Dateien gemeinsam zugänglich macht. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Regeln für Bündel

Ein Bündel enthält 1 bis 100 eindeutige aktive Dateien desselben Workspaces. Dateien und Ordner lassen sich nicht mischen. Jede Datei muss im zugewiesenen Unterbaum des Mitglieds liegen. Die Dateien-Leiste verhindert eine gemischte Auswahl. Die API lehnt Workspace-Mischung mit **All files must be in the same workspace** und fehlende, doppelte, gelöschte oder verborgene Dateien mit **Some files were not found** ab.

Der Absender braucht **Freigabelinks erstellen**. Workspace-Richtlinien können Linkerstellung sperren, acht Zeichen Passwortlänge verlangen oder die Gültigkeit verkürzen. Im Free-Tarif sind fünf aktive Links und höchstens sieben Tage Gültigkeit erlaubt, auch bei längerer Auswahl.

## Schritte

1. Öffnen Sie im Web **Dateien** im Workspace, in dem alle gewünschten Dateien liegen.
2. Wählen Sie nur die Dateien dieser Zustellung. Wählen Sie Ordner ab; sie brauchen einen eigenen Ordnerlink.
3. Nutzen Sie die Sammelaktion **Teilen**. Der Dialog sollte **N Dateien · ein Link für alle** nennen.
4. Wählen Sie **Per Link** für eigene Zustellung oder **Per E-Mail** für bis zu 50 Empfänger.
5. Setzen Sie **Gültig für** und bei Bedarf ein Passwort. Aktivieren Sie für benannte Empfänger im E-Mail-Tab **Nur diese Personen können den Link öffnen.**.
6. Prüfen Sie vor Absenden die Anzahl erneut und wählen Sie **Link erstellen** oder **Senden**.
7. Kopieren Sie beim reinen Link das Ergebnis aus **Freigabelink erstellt**. Warten Sie bei E-Mail auf **Mit N Empfängern geteilt.** oder die Teilzustellmeldung.
8. Öffnen Sie die Bündel-URL in einem abgemeldeten Browser. Vergleichen Sie jeden Dateinamen mit der Auswahl aus Schritt 2.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Aktivität eines Links für mehrere Dateien mit Gesamtaufrufen, Downloads und Zugriffsereignissen des Bündels." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ein Bündel ist ein Freigabeeintrag. Die Linkaktivität erfasst daher Zugriffe auf die gemeinsame Zustellung. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Änderungen nach der Erstellung

Die Bündelauswahl wird bei URL-Erstellung gespeichert. Späteres Auswählen fügt keine Datei hinzu. Der erste Eintrag steht zudem im älteren Feld `file_id`. Wird diese erste Datei vollständig gesperrt, lehnt die Zielprüfung das ganze Bündel mit **This content has been locked by its owner** ab. Ein späterer vollständig gesperrter Eintrag entfällt einzeln aus der Empfängerliste; direkter Zugriff auf diese Datei meldet **File not found or has been deleted**. Die Linkadresse bleibt in beiden Fällen gleich. E-Mails und Benachrichtigungen nennen weiter die ursprüngliche Gesamtdateianzahl.

Ohne Dateiauswahl in der Anfrage folgt **file_ids array is required**. Ab 101 Dateien folgt **Maximum 100 files per share link**. Dabei entsteht kein Bündel. Scheitern nach Erstellung alle E-Mails, meldet die API **Could not send email**. Der Freigabelink kann schon bestehen. Prüfen Sie vor Wiederholung **Freigabe**.

## Erwartetes Ergebnis

Eine aktive URL zeigt die geprüfte Dateiauswahl mit gewählter Gültigkeit, Passwort und Empfängerregel. Unter **Freigabe** steht die Zustellung als ein Bündellink statt eines Links je Datei.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Linkaktivität prüfen](/sharing/link-activity)

---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien als eine Freigabe zustellen",
  "summary": "Erstellen Sie einen Freigabelink für 1–100 Dateien desselben Workspaces. Setzen Sie Empfänger- und Download-Regeln und prüfen Sie vor Versand das vollständige öffentliche Bündel.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, src/components/share/ShareShell.astro. Begrenzte Korrektur am 2026-10-23 anhand von apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts, src/components/share/ShareShell.astro: aktuelle Bündelfelder und ZIP-Verhalten abgeglichen. Allgemeine Download-Regeln präzisiert, ohne ignorierte Bündelfelder oder allgemeine Bildvarianten zu versprechen. Prüfdatum und Aufnahmeumfang beibehalten. Keine Freigabeaktion in Produktion ausgeführt.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "Dateibündel zustellen",
    "Versand und Nutzung von Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Ein Bündel fasst Dateien unter einer Freigabe-URL zusammen. Alle müssen aktiv, sichtbar, in Ihrem erlaubten Bereich und im selben Workspace sein. Ein Freigabelink enthält höchstens 100 Dateien.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Vier Schritte: Dateien eines Workspaces wählen, Link oder E-Mail nutzen, Teilzustellung prüfen und jede Bündelkachel testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen Sie einen Freigabelink für die geprüfte Dateiauswahl. Prüfen Sie Versandfehler vor der Wiederholung sowie das Bündel und seine verfügbaren Download-Aktionen auf der Empfängerseite. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter **Dateien** zwischen 1 und 100 aktive Dateien desselben Workspaces. Sie brauchen `create_share_links`. Jedes Element muss sichtbar und innerhalb Ihres erlaubten Ordnerbereichs sein.
2. Wählen Sie **Teilen**. Der Dialog muss **ein Link für alle** angeben. Doppelte IDs, fehlende Dateien, andere Workspaces und verborgene Ziele werden abgelehnt.
3. Wählen Sie **Per E-Mail** zur Zustellung oder **Per Link** für eine Zugangs-URL. E-Mail erlaubt höchstens 50 eindeutige Empfängeradressen. Lassen Sie **Nur diese Personen können den Link öffnen.** aktiv, wenn Weiterleitung keinen Zugriff geben darf.
4. Setzen Sie **Gültig für** und bei Bedarf ein Passwort mit mindestens 8 Zeichen. Der Bündelendpunkt speichert derzeit Gültigkeit, Passwort, Empfängerzugriff, Titel und Nachricht. Reine Ansicht, Metadatenentfernung und Download-Obergrenze aus dem Webdialog werden bei Bündelerstellung nicht angewandt.
5. Erstellen oder senden Sie. Teilversand nennt nicht erreichte Adressen. Scheitern alle E-Mails, folgt **Could not send email** nach Linkerstellung. Prüfen Sie vor Wiederholung **Freigabe**, um einen weiteren aktiven Freigabelink zu vermeiden. Ergänzen Sie reine Ansicht oder Download-Obergrenze danach mobil.
6. Öffnen Sie die URL privat und prüfen Sie Dateianzahl und Namen. Mehrere sichtbare Dateien zeigt das Raster **Bundle**. Prüfen Sie jede Kachel. Bei erlaubten Downloads fordert **Download all** eine ZIP-Datei der sichtbaren Bündeleinträge an. Es gelten 10.000 Archiveinträge, 5 GiB und die Zugriffs- und Download-Grenzen des Freigabelinks.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Freigabebestätigung mit neuer URL und Kopierschaltfläche." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Kopieren Sie nach Bündelerstellung die einzige URL. Testen Sie genau diese Adresse vor Versand über den gewählten Kanal. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine aktive Freigabe-URL öffnet das geprüfte Bündel mit Gültigkeit, Passwort und Empfängerbeschränkung. Spätere mobile Änderungen behalten dieselbe URL.

**Änderung oder Löschung einer Quelldatei verändert die auslieferbaren Inhalte. Ein Bündel ist kein unabhängiges Archiv.**
**Ein neues Bündel widerruft keine älteren Links auf dieselben Dateien.**

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Zustellung prüfen](/sharing/audit-delivery)

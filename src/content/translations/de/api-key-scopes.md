---
{
  "articleId": "hc-api-key-scopes",
  "locale": "de",
  "revision": 1,
  "title": "Lese-, Upload- oder Vollzugriff für API-Schlüssel wählen",
  "summary": "Wählen Sie Nur lesbar, Nur Upload oder Vollzugriff nach den benötigten Clientaktionen. Prüfen Sie eine erlaubte Anfrage und eine ausdrücklich verweigerte Grenze.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "API-Schlüssel Berechtigung",
    "Lesezugangsdaten",
    "Upload-Zugangsdaten",
    "Vollzugriff",
    "geringste nötige Berechtigung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
dosya-Berechtigungen sind getrennte Aktionsklassen, keine Stufenleiter. **Nur Upload** umfasst kein Lesen. Erlaubte Protokolle ergänzen keine fehlenden Befugnisse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Vier Schritte: Nur lesbar, Nur Upload und Vollzugriff vergleichen, Clientmethoden einer Klasse zuordnen, eine erlaubte Anfrage testen und die Ablehnung außerhalb der Berechtigung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Nur lesbar, Nur Upload und Vollzugriff vergleichen, Clientmethoden einer Klasse zuordnen, eine erlaubte Anfrage testen und die Ablehnung außerhalb der Berechtigung prüfen. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungsmodell

**Nur lesbar** erlaubt Auflisten und Herunterladen. **Nur Upload** umfasst Uploadvorgänge und das Erstellen von Zielordnern, aber weder Listen noch Löschen bestehender Daten. **Vollzugriff** umfasst Lesen, Hochladen, Verschieben, Löschen und weitere Verwaltungsänderungen innerhalb von Rolle und Einschränkungen.

GET, HEAD und OPTIONS brauchen bei REST normalerweise Lesezugriff. Jede Route unter `/api/upload/*` und `POST /api/folders` braucht Schreibzugriff. Nicht zugeordnete Änderungen werden vorsorglich nur mit Vollzugriff erlaubt.

## Schritte

1. Notieren Sie genaue Endpunkte und Methoden des Clients, auch zur Prüfung und Bereinigung.
2. Wählen Sie **Nur lesbar** für reine Listen und Downloads oder **Nur Upload**, wenn der Job nur annimmt und anderswo prüfen kann.
3. Wählen Sie **Vollzugriff** nur für Umbenennen, Verschieben, Freigeben, Löschen oder die Kombination von Lesen mit eingeschränktem Schreiben.
4. Setzen Sie Protokoll-, Workspace-, Herkunfts-, Nutzungs- und Gültigkeitsregeln. Diese ersetzen die Aktionsberechtigung nicht.
5. Erstellen Sie den API-Schlüssel. Status und Ergebnis einer vorgesehenen Anfrage müssen die Befugnis belegen.
6. Senden Sie eine harmlose Anfrage außerhalb dieser Klasse und erwarten Sie `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Wichtige Einzelheit bei Uploads

Die Karte Nur Upload sagt **Neue Dateien hinzufügen. Bereits vorhandene Dateien lassen sich nicht lesen oder löschen.** Der Uploadendpunkt kann eine aktive gleichnamige Datei als neue Version übernehmen. Wählen Sie eindeutige Namen, wenn die Integration nie die Versionshistorie bestehender Dateien ändern darf.

Wirksamer Zugriff ist die Schnittmenge aus Berechtigung, Protokoll, Workspace- oder Ordnerbereich, aktueller Rolle, IP-/Zeitregeln, Nutzungslimits, Tarifregeln und Inhaltssperren. Vollzugriff umgeht keine dieser Regeln.

API-Schlüssel sind nach Erstellung nicht bearbeitbar. Für engere oder weitere Produktionsrechte duplizieren Sie die verfügbaren Einstellungen, erstellen ein neues Geheimnis und stellen den Client um. Widerrufen Sie den alten API-Schlüssel nach der Prüfung.

## Erwartetes Ergebnis

Der API-Schlüssel führt die erforderliche Aktionsklasse aus. Die bewusste Grenzanfrage erhält die genaue Berechtigungsablehnung. Einschränkungen werden nicht mit zusätzlichen Befugnissen verwechselt.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="dosya-API-Schlüsselberechtigungen: Lese-, Upload- und Vollzugriff erlauben möglichst eng begrenzte Zugangsdaten." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie die engste passende Berechtigung und prüfen Sie beide Seiten ihrer Grenze. <a href="/screenshots/api-key-permission-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [API-Schlüssel auf einen Ordner beschränken](/developers/api-key-folder-access)
- [Protokolle begrenzen](/developers/api-key-protocols)

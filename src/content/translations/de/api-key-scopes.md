---
{
  "articleId": "hc-api-key-scopes",
  "locale": "de",
  "revision": 2,
  "title": "Lese-, Upload-, Sicherungs- oder Vollzugriff für API-Schlüssel wählen",
  "summary": "Wählen Sie Nur lesbar, Nur Upload, Sicherung oder Vollzugriff nach den benötigten Clientaktionen. Prüfen Sie eine erlaubte Anfrage und eine ausdrücklich verweigerte Grenze.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts und apps/api/src/middleware.ts quellengeprüft. Produktionsstatus: Die Berechtigung Sicherung und die Ablehnung gleichnamiger Uploads bei Nur Upload sind live. Die Beispiele wurden für diese Fassung nicht gegen den Live-Dienst ausgeführt.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "API-Schlüssel Berechtigung",
    "Lesezugangsdaten",
    "Upload-Zugangsdaten",
    "Sicherungszugangsdaten",
    "Vollzugriff",
    "geringste nötige Berechtigung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
dosya-Berechtigungen sind getrennte Aktionsklassen, keine Stufenleiter. **Nur Upload** umfasst kein Lesen. **Sicherung** ergänzt Lesen und neue Versionen, entfernt aber nie etwas. Erlaubte Protokolle ergänzen keine fehlenden Befugnisse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Vier Schritte: die vier Berechtigungen vergleichen, Vollzugriff für Entfernen und Freigeben vorbehalten, eine erlaubte Anfrage testen und die Ablehnung außerhalb der Berechtigung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Nur lesbar, Nur Upload, Sicherung und Vollzugriff vergleichen, Vollzugriff für Entfernen und Freigeben vorbehalten, eine erlaubte Anfrage testen und die Ablehnung außerhalb der Berechtigung prüfen. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungsmodell

**Nur lesbar** erlaubt Auflisten und Herunterladen. **Nur Upload** umfasst Uploadvorgänge und das Erstellen von Zielordnern. Es kann weder bestehende Daten auflisten noch eine bereits vorhandene Datei ändern. **Sicherung** verbindet beides und kann zusätzlich eine neue Version einer bestehenden Datei anlegen. Löschen, Papierkorb, Umbenennen, Verschieben, Kopieren, Freigeben und die Verwaltung von Mitgliedern, Schlüsseln oder Einstellungen bleiben ausgeschlossen. **Vollzugriff** umfasst jede Aktion, die die Mitgliedsrolle erlaubt, weiterhin begrenzt durch die Einschränkungen des API-Schlüssels.

GET, HEAD und OPTIONS brauchen bei REST normalerweise Lesezugriff. Jede Route unter `/api/upload/*` und `POST /api/folders` braucht Schreibzugriff. Die Synchronisierungsrouten hinter `dosya sync` und `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` und `/api/sync/chunks/*`) brauchen Lese- und Schreibzugriff zugleich. Beides haben nur Sicherung und Vollzugriff. Nicht zugeordnete Änderungen werden vorsorglich nur mit Vollzugriff erlaubt.

## Schritte

1. Notieren Sie genaue Endpunkte und Methoden des Clients, auch zur Prüfung und Bereinigung.
2. Wählen Sie **Nur lesbar** für reine Listen und Downloads. **Nur Upload** passt, wenn der Job nur neue Dateien hinzufügt und anderswo geprüft wird. **Sicherung** passt, wenn ein unbeaufsichtigter Job hochlädt, geänderte Dateien als Versionen erneut sendet und das Ergebnis selbst prüft.
3. Wählen Sie **Vollzugriff** nur, wenn der Ablauf umbenennen, verschieben, freigeben, löschen oder den Workspace verwalten muss.
4. Setzen Sie Protokoll-, Workspace-, Herkunfts-, Nutzungs- und Gültigkeitsregeln. Diese ersetzen die Aktionsberechtigung nicht.
5. Erstellen Sie den API-Schlüssel. Status und Ergebnis einer vorgesehenen Anfrage müssen die Befugnis belegen.
6. Senden Sie eine harmlose Anfrage außerhalb dieser Klasse und erwarten Sie `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Wichtige Einzelheit bei Uploads

Die Karte Nur Upload sagt **Neue Dateien hinzufügen. Bereits vorhandene Dateien lassen sich nicht lesen oder löschen.** Ein Upload auf eine aktive Datei, ob über ihre ID oder über einen Namen, den der Ordner schon enthält, wird mit `This API key can only upload new files; it cannot replace an existing file.` abgelehnt. Eine Datei im Papierkorb zählt dabei nicht. Ein solcher Upload legt daneben eine neue Datei an.

Die Karte Sicherung sagt **Lesen, hochladen, neue Versionen hinzufügen. Löschen, Umbenennen, Verschieben und Teilen nicht möglich.** Mit einem API-Schlüssel dieser Art wird derselbe Upload zu einer neuen Version. Die bisherigen Bytes bleiben im Versionsverlauf der Datei. Jeder Workspace bewahrt je Datei nur eine begrenzte Zahl von Versionen auf. Viele erneute Uploads derselben Datei verdrängen deshalb irgendwann ihre älteste Version.

Wirksamer Zugriff ist die Schnittmenge aus Berechtigung, Protokoll, Workspace- oder Ordnerbereich, aktueller Rolle, IP-/Zeitregeln, Nutzungslimits, Tarifregeln und Inhaltssperren. Vollzugriff umgeht keine dieser Regeln.

API-Schlüssel sind nach Erstellung nicht bearbeitbar. Für engere oder weitere Produktionsrechte duplizieren Sie die verfügbaren Einstellungen, erstellen ein neues Geheimnis und stellen den Client um. Widerrufen Sie den alten API-Schlüssel nach der Prüfung.

## Erwartetes Ergebnis

Der API-Schlüssel führt die erforderliche Aktionsklasse aus. Die bewusste Grenzanfrage erhält die genaue Berechtigungsablehnung. Einschränkungen werden nicht mit zusätzlichen Befugnissen verwechselt.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="dosya-API-Schlüsselberechtigungen: Nur lesbar, Nur Upload, Sicherung und Vollzugriff erlauben möglichst eng begrenzte Zugangsdaten." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie die engste passende Berechtigung und prüfen Sie beide Seiten ihrer Grenze. <a href="/screenshots/api-key-permission-2026-12-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Einen API-Schlüssel für Sicherungen erstellen](/developers/api-key-backup)
- [API-Schlüssel auf einen Ordner beschränken](/developers/api-key-folder-access)
- [Protokolle begrenzen](/developers/api-key-protocols)

---
{
  "articleId": "hc-request-limits",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage: Typen, Größen, Anzahl und Gültigkeit",
  "summary": "Legen Sie Annahmeregeln, Ziel, Upload-Ende und die Ordnung in Personenordnern fest.",
  "category": "sharing",
  "articleSlug": "request-limits",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Anfrage-/Bearbeitungsdialoge, öffentliche Regeln und Vorabfehler, Web/API-Quellen und gezielte Tests am 2026-10-12 geprüft. Screenshots nutzen isolierte aktuelle lokale API-Testdaten und fiktive Anfragen. Bestätigt: Erweiterungen, Einzeldateigröße, Gesamtanzahl, Gültigkeit, serverseitige Durchsetzung, vorgewählte Personenordner, Titelordner, Zielsichtbarkeit/vollständige Sperren und Workspace-Speicherprüfung. Produktions-E-Mail-Zustellung und große Multipart-Uploads nicht erprobt. Ansicht und wiederholte Texte mit Aufgaben und Screenshot-Thema der Anleitung abgeglichen; Migration: apps/help/scripts/rewrite-task-copy.mjs. Kein Produktverhalten oder Bilddateien geändert.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "Dateianfragegrenzen",
    "erlaubte Erweiterungen",
    "maximale Dateigröße",
    "maximale Dateianzahl",
    "Dateianfragegültigkeit",
    "Personenordner",
    "Upload-Ziel"
  ],
  "sourceRevision": 2,
  "sourceHash": "1cd58caa872542fbbed21aae46da2ec06a68e456aca73f84ed3f300d8058814d"
}
---
Öffnen Sie **Dateianfragen → Neue Anfrage**, wählen Sie **Per Link** oder **Per E-Mail** und erweitern Sie **Weitere Einstellungen**. **Erlaubte Dateiendungen** regelt Typen, **Max. Dateigröße (MB)** jede Datei und **Max. Dateien** die Gesamtplätze. Die öffentliche Seite zeigt aktive Regeln vor der Auswahl.

## Vor dem Start

- Wählen Sie ein aktives sichtbares Ziel. Ausgeblendete, fehlende oder vollständig gesperrte Ordner sind ausgeschlossen.
- Schätzen Sie größte Originaldatei und Gesamtanzahl. Auch Tests verbrauchen Plätze.
- Prüfen Sie freien Workspace-Speicher. Leere Felder umgehen weder Speicher noch Workspace-Richtlinien.
- Entscheiden Sie über getrennte Personenordner. Sie sind bei neuen Anfragen vorausgewählt.

## Anfrageregeln festlegen

1. Öffnen Sie **Dateianfragen** → **Neue Anfrage**.
2. Wählen Sie **Per Link** zur eigenen Zustellung oder **Per E-Mail** für erfasste Einladungen.
3. Setzen Sie einen klaren Titel und Nachricht als Upload-Anweisung.
4. Wählen Sie **Gültig bis**: **Nie**, **1 Tag**, **7 Tage**, **30 Tage** oder **90 Tage**. Anfangs gilt **7 Tage**.
5. Wählen Sie **Upload-Ziel**. Ohne Ordner erscheint **Hauptebene des Workspaces**.
6. Lassen Sie **Eigener Ordner pro hochladender Person** für getrennte Einreichungen aktiv. Mit Titel entstehen zuerst ein Titelordner, darunter Personenordner.
7. Öffnen Sie **Weitere Einstellungen**.
8. Setzen Sie kommagetrennte **Erlaubte Dateiendungen** mit Punkt, etwa `.pdf, .svg, .png`.
9. Setzen Sie **Max. Dateigröße (MB)** je Datei.
10. Setzen Sie **Max. Dateien** für alle fertigen Dateiplätze der Anfrage.
11. Erstellen oder senden Sie. Prüfen Sie privat die Zeilen **Accepts**, **Per file** und **Slots**.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp"><img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Anfragedialog für Brand asset collection mit weiteren Einstellungen: PDF, SVG, PNG, maximal 50 MB und 12 Dateien." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie Erweiterungen, Einzelgröße und Gesamtanzahl gemeinsam. Personenordner regeln die Ordnung, nicht die Annahme. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Wirkung der Grenzen

**Erlaubte Dateiendungen** prüft die letzte Erweiterung ohne Groß-/Kleinschreibung. Ohne Erweiterung besteht eine Datei bei vorhandener Liste die Browserprüfung nicht. Umbenennen wandelt keine Inhalte um.

**Max. Dateigröße (MB)** gilt je Datei, nicht für die gesamte Übertragung. Der Browser lehnt zu große bereitgestellte Dateien vor Upload ab; die API prüft vor Speichern erneut.

**Max. Dateien** zählt fertige Uploads der ganzen Anfrage. Die öffentliche Seite zieht den bisherigen Zähler ab und zeigt die Restplätze. Sind alle belegt, schließt sich der Uploadbereich und meldet eine volle Anfrage.

Die Frist unter **Gültig bis** beginnt mit Erstellung oder Änderung der Anfrage. Danach nimmt die Seite nichts mehr an. Die Auswahl **Nie** entfernt nur diese Frist. Widerruf, Speicher und andere Prüfungen gelten weiter.

## Personenordner und Ziel

Bei Personenordnern nutzt dosya den eingegebenen Namen, die geprüfte Einladungsadresse, die eingegebene E-Mail-Adresse, den per Ziehen und Ablegen übergebenen Ordnernamen oder einen generierten Gastcode. Gleiche Namen bleiben durch den Code getrennt.

Die Ordnerwahl bleibt auf den Workspace-Umfang beschränkt. Beschränkte Mitglieder wählen nur ihren Unterbaum. Auch ein vorübergehendes persönliches Entsperren macht einen vollständig gesperrten Ordner nicht zum Anfrageziel.

## Erwartetes Ergebnis

Die Seite zeigt aktive Regeln. Dateien mit erlaubten Typen lassen sich auswählen und einreichen. Falsche Erweiterungen, Übergröße, leere Dateien und Dateien über den Restplätzen werden vor dem Transfer markiert. Fertige Dateien liegen im Ziel und, falls ausgewählt, in Personenordnern.

## Grenzen und Bearbeitung

- Leere Zusatzfelder setzen keine eigene Anfragegrenze.
- Null entfernt im aktuellen Editor Größen- oder Anzahlgrenzen. Negative und nicht endliche Werte lehnt die API ab.
- Regeländerung gilt für spätere Einreichungen, nicht für vorhandene Dateien.
- Grenzen reservieren keinen Speicher. Andere Uploads oder Workspace-Richtlinien können vor Abschluss Kapazität verbrauchen.

## Fehlerbehebung

**Gültige Datei abgelehnt.** Vergleichen Sie die letzte Erweiterung mit den Marken. Exportieren Sie ein erlaubtes Format, statt nur umzubenennen.

**Alle Plätze sind voll.** Prüfen Sie fertige Uploads in den Details. Erhöhen Sie **Max. Dateien** oder erstellen Sie eine neue Anfrage für weitere Einreichungen.

**Passende Datei scheitert trotzdem.** Prüfen Sie Workspace-Speicher, Ordnersperren und Dienststatus. Die Anfragegröße ist nur eine Uploadprüfung.

**Ziel nicht wählbar.** Der Ordner muss bestehen, rollensichtbar und nicht vollständig gesperrt sein. Wählen Sie nötigenfalls einen anderen.

## Häufige Fragen

### Gilt Max. Dateien je Person?

Nein. Es ist die Gesamtanzahl fertiger Dateien über alle Personen.

### Gilt Max. Dateigröße für den ganzen Stapel?

Nein. Sie gilt für jede Datei einzeln.

### Kann ich Grenzen nach Linkversand ändern?

Ja, solange Sie die Anfrage verwalten dürfen. Testen Sie nach Speichern dieselbe öffentliche URL. Spätere Uploads nutzen die neuen Regeln.

## Weitere Anleitungen

- [Dateianfragen](/sharing/file-request)
- [Anfragepasswort hinzufügen](/sharing/request-password)
- [Einladen und Einreichungen prüfen](/sharing/request-recipients)
- [Anfrage-Upload abschließen](/sharing/request-upload)
- [Speichernutzung verstehen](/uploading/storage-usage)

---
{
  "articleId": "hc-search-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien im richtigen Workspace suchen",
  "summary": "Suchen Sie Datei- und Ordnernamen in der aktuellen Dateien-Ansicht des aktiven Workspaces. Leeren oder ändern Sie Filter, wenn ein Element fehlt.",
  "category": "files",
  "articleSlug": "search-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Dateiseite sowie Web-/API-Quellen am 2026-10-14 geprüft. Der isolierte lokale Screenshot nutzt kontrollierte Fixtures der aktuellen API. Er bestätigt die Seitensuche nach roadmap im Workspace Acme Studio. Quellen und Tests bestätigen Eingabeverzögerung, aktiven Workspace-/Ordner-/Filter-/Gruppenbereich, Rückkehr zur ersten Seite, Suche ohne Beachtung der Groß-/Kleinschreibung, wörtliche Prozentzeichen/Unterstriche sowie Ausblendungs-, Sperr- und Rollengrenzen. Inhaltsindexierung und Workspace-übergreifende Ergebnisse wurden nicht beobachtet und werden nicht behauptet. Eine aufgabenspezifische Übersicht wurde aus den geprüften Bedienelementen ergänzt. Darstellung und wiederholte Texte wurden mit den bestehenden Schritten dieser Anleitung und dem Screenshot-Thema abgeglichen. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien wurden nicht verändert.",
  "related": [
    "hc-organize-files",
    "hc-move-rename",
    "hc-navigate-web-app",
    "hc-contact-support"
  ],
  "keywords": [
    "Dateien suchen",
    "Datei finden",
    "Dateiname",
    "Ordner durchsuchen",
    "Workspace durchsuchen",
    "Suchbereich",
    "Suchergebnis fehlt",
    "Filter"
  ],
  "sourceRevision": 3,
  "sourceHash": "2d2d6ba1427089ba692e97530e5dd5c82b6f6d6fc0adeb353307cf465f75302e"
}
---
Öffnen Sie **Dateien** im Workspace, der das Element enthalten sollte. Nutzen Sie das kleinere Feld **Dateien suchen …** in der Dateien-Symbolleiste. Es sucht Datei- und Ordnernamen in der aktuellen Ansicht. Es durchsucht keine Dateiinhalte und führt nicht alle Workspaces in einer Ergebnisliste zusammen.

Das größere Feld in der Kopfzeile findet auch App-Ziele wie Einstellungen, Integrationen und Hilfe. Nutzen Sie das Suchfeld in der Dateien-Symbolleiste, um die Dateiliste auf der Seite einzugrenzen.

<figure class="help-screenshot"><a href="/screenshots/file-search-scope-map-2026-10-14.webp"><img src="/screenshots/file-search-scope-map-2026-10-14.webp" alt="Vier Schritte zur Dateisuche: Workspace, Dateien-Ansicht und Namen wählen, dann Treffer prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie Workspace und Dateien-Ansicht, bevor Sie nach einem Namen suchen. <a href="/screenshots/file-search-scope-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie den Workspace-Namen in der Auswahl oben links.
- Prüfen Sie die Pfadnavigation und die Seitenleistenauswahl. Ordner, Typfilter oder Gruppe legen den Bereich der Dateisuche fest.
- Beginnen Sie mit einem markanten Namensteil statt mit einem vermuteten vollständigen Pfad.
- Andere Mitglieder können auf Elemente zugreifen, die Sie nicht sehen. Suchtreffer folgen Ihrer Rolle sowie Regeln für ausgeblendete Elemente und Ordnersperren.
- Könnte das Element gelöscht sein, durchsuchen Sie die passende Ansicht **Gelöscht** nur, wenn Ihre Rolle darauf zugreifen darf.

## Schritte: Aktuelle Dateien-Ansicht durchsuchen

1. Öffnen Sie **Dateien**.
2. Wählen Sie den richtigen Workspace.
3. Für den Workspace-Stammordner wählen Sie das Haussymbol und **Alle**. Soll nur ein Ordner, Typ oder eine Gruppe durchsucht werden, öffnen Sie zuerst diese Ansicht.
4. Geben Sie in **Dateien suchen …** einen Datei- oder Ordnernamensteil ein. dosya wartet beim Tippen kurz und beginnt dann auf der ersten Ergebnisseite.
5. Prüfen Sie die angezeigten Zeilen. Vergleichen Sie Name, Typ, Größe, Datum und Herkunft, soweit die Spalten verfügbar sind.
6. Öffnen Sie den Treffer und prüfen Sie, ob es das gewünschte Element ist.
7. Leeren Sie das Suchfeld, um die aktuelle Ordner- oder Filteransicht wiederherzustellen.

<figure class="help-screenshot">
  <a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="dosya-Dateiseite im Workspace Acme Studio: roadmap im englischen Feld Search files und Q4 product roadmap.pdf als einzige Trefferzeile." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Suche in der Dateien-Symbolleiste grenzt die aktive Ansicht nach Namen ein. Der Workspace bleibt Acme Studio. Nur die passende roadmap-PDF erscheint als Zeile. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Erfolglose Suche erweitern

1. Leeren Sie das Suchfeld.
2. Wählen Sie das Haussymbol, um zum aktiven Workspace-Stammordner zurückzukehren.
3. Wählen Sie **Alle**, wenn **Dokumente**, **Videos**, **Bilder**, **Freigaben**, **Ausgeblendet**, **Gelöscht** oder eine Gruppe aktiv ist.
4. Suchen Sie nach einem kürzeren, markanten Namensteil. Die Groß-/Kleinschreibung wird vereinheitlicht und sollte daher nicht entscheidend sein.
5. Öffnen Sie wahrscheinliche Ordner und wiederholen Sie die Suche, wenn das Element nicht im Stamm liegt.
6. Wechseln Sie nur in einen anderen Workspace, wenn das Element zu einem anderen gehört. Wiederholen Sie dort die Suche.
7. Sieht ein anderes Mitglied das Element, Sie aber nicht, bitten Sie einen Workspace-Inhaber um Prüfung von Rolle, Ordnerbeschränkung, Ausblendungsregeln und Ordnersperre.

## Erwartetes Ergebnis

Die Dateiliste zeigt Datei- und Ordnernamen, die innerhalb der aktiven Ansicht zum Suchtext passen. Das Leeren der Suche stellt diese Ansicht wieder her. Der gewählte Workspace bleibt gleich.

Ein Treffer öffnet das vorhandene Element. Die Suche kopiert oder verschiebt es nicht und ändert seine Berechtigungen nicht.

## Suchgrenzen und Sichtbarkeit

- Die Suche nutzt den aktiven Workspace. Ergebnisse eines anderen erscheinen erst, wenn Sie dorthin wechseln.
- Ein aktueller Ordner beschränkt die Liste auf diesen Ordner. Wechseln Sie zum Stamm oder in einen anderen Ordner, wenn das Element anderswo liegt.
- Typfilter, Gruppen sowie Ansichten für gelöschte oder ausgeblendete Elemente behalten ihren Bereich bei aktiver Namenssuche.
- Der Suchtext wird mit gespeicherten Datei- und Ordnernamen verglichen. Diese Anleitung behauptet keine Volltextsuche in PDFs, Dokumenten, Archiven, Bildern oder Medienmetadaten.
- Ausgeblendete oder nicht zugängliche Elemente bleiben an Sichtbarkeitsregeln gebunden. Die Suche umgeht weder Rolle noch Ordnerbeschränkung oder Sperre.
- `%` und `_` gelten als Zeichen im Dateinamen, nicht als Suchplatzhalter.
- Geänderter Suchtext setzt die Liste auf Seite eins zurück. Eine alte Seitenzahl kann die ersten Treffer dann nicht verdecken.

## Fehlerbehebung

**Keine Dateien passen zu Ihrer Suche.** Leeren Sie das Feld. Wählen Sie das Haussymbol und **Alle**. Suchen Sie nach einem kürzeren Namensteil. Prüfen Sie, ob zuvor ein Ordner, eine Gruppe oder ein Typfilter aktiv war.

**Eine Datei erscheint nur in einem Workspace.** Workspaces haben getrennte Inhalte. Wechseln Sie in den Workspace, zu dem die Datei gehört. Der Wechsel verschiebt sie nicht.

**Ein Teammitglied findet die Datei, Sie aber nicht.** Vergleichen Sie zuerst den genauen Workspace und Ordner. Bitten Sie dann einen Inhaber um Prüfung von Zugriff, Ausblendungsregeln, Ordnersperre und einer Ordnerbeschränkung der Rolle.

**Die Suche findet Dateinamen, aber keine Wörter im Dokument.** Die hier beschriebene Dateisuche prüft Namen. Öffnen Sie eine unterstützte Vorschau und nutzen Sie deren interne Bedienelemente. Oder laden Sie die Datei herunter und durchsuchen Sie sie mit einem passenden lokalen Programm.

**Die Ergebnisliste wirkt zu eng.** Verlassen Sie vor der neuen Suche die aktive Dokument-, Video-, Bild-, Freigabe-, Ausblendungs-, Papierkorb- oder Gruppenansicht.

**Eine umbenannte Datei passt nicht mehr zum alten Suchtext.** Suchen Sie nach dem neu gespeicherten Namen. Umbenennen ändert den Namen, den die Namenssuche erfasst und anzeigt.

## Häufige Fragen

### Kann ich Dateien in einem anderen Workspace suchen?

Ja, nachdem Sie in diesen Workspace gewechselt sind. Die Dateiseite durchsucht jeweils einen aktiven Workspace.

### Durchsucht Dateien auch Dokumentinhalte?

Die hier beschriebene Suche prüft Datei- und Ordnernamen. Diese Anleitung behauptet keine Volltextindexierung von Dokumentinhalten.

### Warum fehlt eine Datei, obwohl ich ihren Namen kenne?

Häufige Ursachen sind ein falscher Workspace, ein anderer Ordner, ein Filter oder eine Gruppe, gelöschte/ausgeblendete Elemente oder Zugriffsbeschränkungen. Erweitern Sie den Bereich in dieser Reihenfolge, bevor Sie Hilfe anfordern.

## Weitere Anleitungen

- [Dateien mit Ordnern, Favoriten und Gruppen organisieren](/files/organize-files)
- [Dateien oder Ordner verschieben und umbenennen](/files/move-and-rename)
- [In der Web-App navigieren](/account/navigate-web-app)
- [Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)

---
{
  "articleId": "hc-move-rename",
  "locale": "de",
  "revision": 1,
  "title": "Dateien oder Ordner verschieben und umbenennen",
  "summary": "Benennen Sie Elemente im selben Ordner um oder verschieben Sie Dateien und Ordner innerhalb des aktiven Workspaces. Beachten Sie Namenskonflikte und Berechtigungen.",
  "category": "files",
  "articleSlug": "move-and-rename",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Dateiseite und Web-/API-Quellen am 2026-10-12 geprüft. Lokale Screenshots nutzen einen isolierten Inhaber-Workspace mit kontrollierten Fixtures der aktuellen API. Sie zeigen echte Umbenennungs- und Verschiebedialoge. Quellen und Tests bestätigen Datei-/Ordnerberechtigungen, Ablehnung bei gleichem Ordner oder doppeltem Namen, Schutz vor Zyklen, Namen mit einem Pfadabschnitt und Mehrfachverschiebungen. Fixture-Dialoge vor dem Absenden geprüft. Workspace-übergreifende Übertragung und Auswirkungen auf jede bestehende Freigabelink-Konfiguration wurden nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-search-files",
    "hc-create-link",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "Datei verschieben",
    "Ordner verschieben",
    "Datei umbenennen",
    "Ordner umbenennen",
    "In Ordner verschieben",
    "Doppelter Name",
    "Dateiendung",
    "Workspace"
  ],
  "sourceRevision": 1,
  "sourceHash": "e84d3ead886f07af172144bc66b21b34cd78c704c0ed99692434555bc3ed7c88"
}
---
Nutzen Sie **Umbenennen**, wenn das Element mit neuem Namen im selben Ordner bleiben soll. Nutzen Sie **Verschieben …**, wenn es im aktiven Workspace den Ordner wechseln soll. Die Zielauswahl enthält Ordner dieses Workspaces. Sie überträgt nicht zwischen Workspaces.

## Vor dem Start

- Prüfen Sie den aktiven Workspace und den aktuellen Ordner. Ein ähnlicher Name in einem anderen Workspace bezeichnet ein anderes Element.
- Prüfen Sie die nötige Berechtigung. Die Rolle kann Datei- und Ordnerumbenennung sowie Dateiverschiebung getrennt steuern.
- Schließen Sie möglichst Editoren oder Synchronisierungsaufgaben, die das Element gerade ändern.
- Prüfen Sie das Ziel auf gleiche Namen. dosya lehnt Konflikte ab, statt still zu überschreiben.
- Testen Sie aktive Freigabelinks, Protokollprogramme und Desktop-Synchronisierung nach der Umordnung. Diese Prüfung setzt nicht voraus, dass sich jeder externe Pfad gleich verhält.

## Schritte: Datei oder Ordner umbenennen

1. Öffnen Sie **Dateien** und suchen Sie das Element.
2. Klicken Sie mit der rechten Maustaste auf die Zeile oder öffnen Sie das Dreipunktmenü.
3. Wählen Sie **Umbenennen**.
4. Geben Sie den neuen Namen ein. Behalten Sie bei Dateien die richtige Endung, sofern Sie nicht bewusst nur die Bezeichnung ändern möchten. Umbenennen konvertiert Inhalte nicht.
5. Wählen Sie **Umbenennen**.
6. Prüfen Sie den neuen Namen im selben Ordner. Öffnen Sie das Element einmal, um die richtige Zeile zu bestätigen.

<figure class="help-screenshot">
  <a href="/screenshots/rename-file-dialog-2026-10-12.webp"><img src="/screenshots/rename-file-dialog-2026-10-12.webp" alt="dosya-Dialog Rename: FY27 budget forecast ist markiert. Die Dateiendung xlsx bleibt gleich." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Ändern Sie den Namen im selben Ordner. Behalten Sie die Endung bei, wenn sich das Format nicht geändert hat. <a href="/screenshots/rename-file-dialog-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ein Element verschieben

1. Öffnen Sie das Datei- oder Ordnermenü und wählen Sie **Verschieben …**.
2. Wählen Sie unter **In Ordner verschieben** den **Stammordner** oder einen Zielordner.
3. Klappen Sie Ordner auf, um Unterordner zu sehen. Nutzen Sie **Ordner suchen…** bei großen Workspace-Hierarchien.
4. Prüfen Sie das im Dialog angezeigte Ziel.
5. Wählen Sie **Verschieben**.
6. Öffnen Sie das Ziel und prüfen Sie, dass das Element dort steht. Prüfen Sie anschließend, dass es im Quellordner nicht mehr erscheint.

<figure class="help-screenshot">
  <a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="dosya-Dialog Move to folder: Projects ist als Ziel über Brand assets und Client contracts gewählt." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Auswahl zeigt Ordner des aktiven Workspaces. Hier ist <strong>Projects</strong> als Ziel gewählt, bevor Move gedrückt wird. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Mehrere Elemente verschieben

1. Markieren Sie die Kästchen der gewünschten Dateien und Ordner.
2. Prüfen Sie die Auswahlzahl in der Sammelaktionsleiste.
3. Wählen Sie **Verschieben**.
4. Wählen Sie einen Zielordner und bestätigen Sie.
5. Lesen Sie die Abschlussmeldung. Konnte ein Teil nicht verschoben werden, nennt dosya die Zahl verschobener und übersprungener Elemente.
6. Prüfen Sie Ziel und Quelle, bevor Sie übersprungene Elemente einzeln erneut verschieben.

## Erwartetes Ergebnis

Umbenennen ändert den angezeigten Namen und belässt das Element im aktuellen Ordner. Verschieben entfernt es aus der Quellliste und stellt es im gewählten Ordner desselben Workspaces dar.

dosya behält ein Element bei, statt eine weitere gespeicherte Kopie anzulegen. Verschobene Ordner nehmen ihre Hierarchie mit. Zugriffs- und Sperrprüfungen sowie Prüfungen auf zyklische Ziele gelten weiterhin.

## Grenzen und Berechtigungen

- Dateinamen dürfen bis zu 255 Zeichen haben, Ordnernamen bis zu 100. Namen müssen ein einzelner sicherer Pfadabschnitt sein. `/`, `\`, Steuerzeichen, `.` und `..` werden abgelehnt.
- Eine Datei darf nicht in einen Ordner mit einer gleichnamigen Datei verschoben werden. Gleichnamige Zielordner werden ebenfalls abgelehnt.
- Verschieben in denselben Ordner wird abgelehnt, weil sich nichts ändern würde.
- Ein Ordner darf weder in sich selbst noch in eigene Unterordner verschoben werden.
- Zum Verschieben von Dateien benötigt Ihre Rolle die Upload-Berechtigung für das Ziel. Für Ordner ist die Berechtigung zum Umbenennen von Ordnern nötig. Umbenennen folgt der jeweiligen Datei- oder Ordnerberechtigung.
- Sperren, Ausblendungen, Ordnerbeschränkungen und Aufbewahrungssperren können Quelle und Ziel zusätzlich einschränken.
- Die Web-Auswahl bleibt im aktiven Workspace. Für andere Workspaces ist ein gesonderter Kopier-, Download-/Upload- oder unterstützter Integrationsweg nötig.

## Fehlerbehebung

**Umbenennen oder Verschieben fehlt.** Ihrer Rolle kann die nötige Datei- oder Ordnerberechtigung fehlen. Oder die Aktion ist in dieser Ansicht nicht verfügbar. Bitten Sie einen Workspace-Inhaber um Rollenprüfung, statt wahllos eine andere Berechtigung zu ändern.

**Eine Meldung zu gleichem Namen erscheint.** Prüfen Sie das Ziel auf den Datei- oder Ordnernamen. Benennen Sie zuerst ein Element um oder wählen Sie einen anderen Ordner. dosya ersetzt vorhandene Elemente nicht still.

**Der Ordner lässt sich nicht verschieben.** Wählen Sie weder ihn selbst noch einen seiner Unterordner. Nutzen Sie einen übergeordneten, gleichrangigen oder unabhängigen Ordner.

**Das Ziel fehlt in der Auswahl.** Prüfen Sie den aktiven Workspace und den Ordnerzugriff. Nutzen Sie die Ordnersuche der Auswahl. Ausgeblendete, unzugängliche und außerhalb Ihres Bereichs liegende Ziele werden nicht offengelegt.

**Die Dateiendung hat sich geändert.** Benennen Sie erneut um und stellen Sie die richtige Endung her. Ein Wechsel von `.xlsx` zu `.pdf` ändert nur den Namen. Er konvertiert keine Tabellenbytes in PDF.

**Nur ein Teil der Sammelverschiebung gelang.** Prüfen Sie die Zahlen verschobener und übersprungener Elemente sowie das Ziel. Verschieben Sie übersprungene Elemente einzeln erneut, um Namens- oder Berechtigungsfehler oder zyklische Ziele zu erkennen.

## Häufige Fragen

### Kann ich eine Datei in einen anderen Workspace verschieben?

Die aktuelle Dateien-Zielauswahl bleibt im aktiven Workspace. Nutzen Sie für andere Workspaces einen passenden Kopier-, Download-/Upload- oder Integrationsweg. Prüfen Sie beide Kopien, bevor Sie etwas löschen.

### Was passiert bei gleichem Namen im Ziel?

dosya lehnt mit einer Namenskonfliktmeldung ab. Die vorhandene Datei oder der Ordner wird nicht still überschrieben.

### Ändert Umbenennen das Format der Datei?

Nein. Umbenennen ändert die Bezeichnung. Brauchen die Inhalte ein anderes Format, nutzen Sie ein Programm mit passender Konvertierung.

## Weitere Anleitungen

- [Dateien mit Ordnern, Favoriten und Gruppen organisieren](/files/organize-files)
- [Dateien im richtigen Workspace suchen](/files/search-files)
- [Freigabelink erstellen](/sharing/create-link)
- [Desktop-Synchronisierungskonflikte verstehen und beheben](/desktop/sync-conflicts)

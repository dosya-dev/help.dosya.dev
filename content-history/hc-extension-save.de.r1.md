---
{
  "articleId": "hc-extension-save",
  "locale": "de",
  "revision": 1,
  "title": "Bilder, Text und Screenshots aus dem Browser speichern",
  "summary": "Erfassen Sie mit Save to dosya markierten Text, ein Bild oder den sichtbaren Seitenausschnitt. Prüfen Sie den Fortschritt und öffnen Sie die fertige Datei.",
  "category": "extension",
  "articleSlug": "save-from-browser",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Echte Textauswahl und sichtbaren Screenshot über aktuelle lokal geladene Chrome-Erweiterung und isolierte API/R2 am 2026-10-10 geprüft. Gespeicherter Text enthielt die Auswahl. PNG-Signatur und Bytelänge des Screenshots entsprachen dem fertigen Warteschlangeneintrag. Ein temporärer Aufnahme-Build änderte Dienst-Ursprungsadressen und gewährte Hostzugriff auf lokale Testseiten. Bild-Kontextmenüaufnahme, Browserberechtigungsabfragen und andere Browser anhand des Quelltexts geprüft, nicht manuell in der Produktivumgebung.",
  "related": [
    "hc-extension-connect",
    "hc-create-link",
    "hc-upload-files"
  ],
  "keywords": [
    "Browser-Erweiterung",
    "Bild",
    "Textauswahl",
    "Screenshot",
    "Webseite",
    "Tastaturkurzbefehl Cmd Shift S",
    "Tastaturkurzbefehl Ctrl Shift S",
    "Wiederholen",
    "Recent saves prüfen"
  ],
  "sourceRevision": 2,
  "sourceHash": "b88db990d919fde890a0ee66e412712de7c4bc341f21d4d2e9d1ccc7bd37ae2b"
}
---
Prüfen Sie in **Save to dosya** das Ziel **Saving to**. Nutzen Sie **Save selection** für markierten Text oder **Save visible screenshot** für den sichtbaren Seitenausschnitt. Bilder speichern Sie per Rechtsklick und **Save image to dosya**. Prüfen Sie unter **Recent saves**, ob der Upload abgeschlossen ist.

## Bevor Sie beginnen

- [Installieren und verbinden Sie die Erweiterung](/extension/install-and-connect). Prüfen Sie die Konto-E-Mail sowie den Workspace und Ordner unter **Saving to**.
- Öffnen Sie eine normale Webseite, deren Inhalte Sie speichern dürfen. Browsereinstellungen, Stores und manche eingebetteten oder gesperrten Inhalte lassen sich nicht aufnehmen.
- Halten Sie die Netzwerkverbindung bis zum Upload-Abschluss aufrecht. Eingereiht ist noch keine fertige Cloud-Kopie.
- Testen Sie zuerst auf einer unbedenklichen Seite. Der sichtbare Screenshot umfasst alles, was im Seitenausschnitt gerade sichtbar ist, auch private Texte.

## Schritte: Markierten Text speichern

1. **Text auf der Seite markieren.** Wählen Sie die Passage vor dem Öffnen der Erweiterung.
2. **Ziel prüfen.** Prüfen Sie in **Save to dosya** das Ziel **Saving to**. Öffnen Sie diese Zeile für einen anderen Workspace oder Ordner.
3. **Auswahl speichern.** Nutzen Sie **Save selection** oder per Rechtsklick auf die Auswahl **Save selection to dosya**.
4. **Ergebnis verfolgen.** Suchen Sie die Textdateizeile unter **Recent saves**. Der Name stammt vom Seitentitel und endet auf .txt.
5. **Fertige Datei öffnen.** Wählen Sie die Zeile nach dem grünen Häkchen. Die Textdatei enthält Seitentitel, Quell-URL und markierten reinen Text.

Markierter Text wird ohne Seitenlayout, Bilder oder erweiterte Formatierung gespeichert. Für die visuelle Anordnung nutzen Sie stattdessen einen Screenshot des betreffenden Bereichs.

## Schritte: Sichtbaren Screenshot speichern

1. **Gewünschten Bereich anzeigen.** Scrollen Sie zum Abschnitt und schließen Sie unerwünschte Menüs oder Überlagerungen.
2. **Popup öffnen.** Prüfen Sie erneut **Saving to** und wählen Sie **Save visible screenshot**.
3. **Recent saves prüfen.** Warten Sie auf die fertige PNG-Zeile. Der Name enthält Seitentitel und Zeitstempel.
4. **Bild öffnen und prüfen.** Öffnen Sie die fertige Zeile in Dosya. Prüfen Sie Sichtbarkeit und Lesbarkeit des Abschnitts.

Erfasst wird der sichtbare Seitenausschnitt des aktiven Tabs. Die Erweiterung scrollt nicht, nimmt keine ganze Seite auf und speichert keine Offline-HTML-Kopie. Scrollen Sie bei langen Seiten zu weiteren Abschnitten und erfassen Sie diese separat.

<figure class="help-screenshot">
  <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">
    <img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Verbundenes Popup Save to dosya mit Beispielziel, Save visible screenshot, Save selection und Bild-Rechtsklickhinweis." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Das <strong>Ziel steht oben</strong>. Darunter wählen Sie <strong>Save visible screenshot</strong> oder <strong>Save selection</strong>. Der Bildhinweis erklärt die separate Rechtsklickaktion. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Bild speichern

1. **Bild auf seiner Seite finden.** Klicken Sie mit rechts auf das Bild selbst, nicht auf einen leeren Seitenbereich.
2. **Erweiterungsaktion wählen.** Wählen Sie **Save image to dosya**. Manche Browser gruppieren Aktionen unter dem Erweiterungsnamen.
3. **Websiteberechtigung prüfen.** Ein blockiertes Bild kann Zugriff auf seine Quellwebsite benötigen. Nutzen Sie im Popup das angebotene Berechtigungsbanner und wiederholen Sie dann. Blockiert die Website weiter, kann die Erweiterung dies nicht umgehen.
4. **Fertige Zeile prüfen.** Prüfen Sie im Popup **Recent saves** und öffnen Sie die Datei in Dosya.

Das Ziel unter **Saving to** gilt auch für diese Bildaktion. Bilder werden als eigene Dateien gespeichert, nicht als Lesezeichen der Seite.

## Tastaturkurzbefehl

Nutzen Sie unter macOS **Command + Shift + S**, sonst **Ctrl + Shift + S**. Bei markiertem Text speichert der Kurzbefehl die Auswahl, andernfalls einen Screenshot des sichtbaren Seitenausschnitts. Entfernen Sie eine Markierung, wenn Sie den Seitenbereich aufnehmen wollten.

Belegt ein anderes Tool oder der Browser den Kurzbefehl, prüfen Sie die Erweiterungs-Kurzbefehleinstellungen oder nutzen Sie die Popup-Schaltflächen. Ein anderer Kurzbefehl ändert das Speicherziel nicht.

## Erwartetes Ergebnis

Recent saves zeigt Namen, Ziel und grünes Häkchen für fertige Einträge. Öffnen Sie die Datei über die Zeile (**Open in dosya**). Alternativ nutzen Sie **Open dosya** über der Liste und öffnen Sie denselben Ordner. Prüfen Sie den gespeicherten Text oder das Bild, bevor Sie die Quellseite schließen.

Die Liste zeigt die letzten Aktivitäten der Erweiterung, keinen vollständigen Speicherbestand. Animationen oder Benachrichtigungen können das Speichern begleiten. Entscheidend ist die fertige Datei.

<figure class="help-screenshot">
  <a href="/screenshots/extension-saved-2026-10-10.webp">
    <img src="/screenshots/extension-saved-2026-10-10.webp" alt="Recent saves mit fertigem PNG-Beispielscreenshot und Textdatei Help guide samples, jeweils mit grünem Häkchen." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Fertige Elemente haben <strong>rechts grüne Häkchen</strong>. Öffnen und prüfen Sie die Datei in Dosya über den Namen. Das Linksymbol daneben startet die Freigabe. <a href="/screenshots/extension-saved-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Fertigen Speichervorgang freigeben

Das Linksymbol neben fertigen Zeilen öffnet einen Freigabedialog. Prüfen Sie die Gültigkeit und erzeugen Sie den Link bewusst. Er ist ein Freigabelink für Empfänger, keine bloße Kopie der angemeldeten Dateiansicht-URL. Die [Freigabeanleitung](/sharing/create-link) hilft bei Zugriff und Gültigkeit.

## Einschränkungen

Einzelne Aufnahmen sind auf 50 MiB begrenzt. Die Meldung nennt 50 MB. Eine Textauswahl ist auf eine Million Zeichen begrenzt. Größere Auswahlen werden gekürzt. Wählen Sie kleinere Passagen, wenn Vollständigkeit wichtig ist.

Normale Webseiten funktionieren meist, gesperrte Browserseiten und manche Bilder anderer Ursprungsadressen eventuell nicht. Die Erweiterung speichert Bilder, markierten Text und sichtbare Screenshots, exportiert aber keine ganzen Seiten als HTML oder PDF. Sie nutzt normalen Speicher, getrennt von Vault.

## Fehlerbehebung

**Select some text first.** Markieren Sie Text auf der aktiven Seite und wählen Sie erneut **Save selection**. Das Öffnen des Popups allein erstellt keine Auswahl.

**This page cannot be captured.** Nutzen Sie eine normale Webseite. Browsereinstellungen, Erweiterungsstores und andere gesperrte Seiten können den Zugriff verweigern.

**Speichern wartet oder scheitert.** Prüfen Sie die Meldung unter **Recent saves**, Netzwerk, Kontoanmeldung, Zielberechtigungen und Speicher. Wählen Sie nach der Behebung des Problems **Retry now** an der betroffenen Zeile. Bei manchen vorübergehenden Fehlern wird automatisch wiederholt.

**Ein Bild ist blockiert.** Prüfen Sie das Berechtigungsbanner der Quellwebsite und wiederholen Sie nach der Freigabe. Funktioniert die ursprüngliche Bild-URL nicht mehr, kehren Sie zur Seite zurück und nehmen Sie neu auf.

**Die Datei liegt im falschen Ordner.** Prüfen Sie **Saving to**. Änderungen gelten für neue Aufnahmen und verschieben keine bereits erfassten oder wartenden Elemente an das neue Ziel. Verschieben Sie bei Bedarf die fertige Datei in Dosya.

**Dem Screenshot fehlt ein Seitenteil.** Scrollen Sie dorthin und nehmen Sie erneut auf. **Save visible screenshot** erfasst einen Seitenausschnitt.

## Häufige Fragen

### Erstellt der Kurzbefehl immer einen Screenshot?

Nein. Bei vorhandener Textauswahl speichert er diese, sonst nimmt er einen sichtbaren Screenshot auf.

### Bleibt beim Textspeichern die Formatierung erhalten?

Es entsteht eine reine Textdatei mit Seitentitel, Quell-URL und markiertem Text.

### Ist eine wartende Aufnahme schon in der Cloud gespeichert?

Warten Sie auf die fertige Zeile und prüfen Sie deren Datei. Wartende Aufnahmen benötigen noch einen erfolgreichen Upload.

## Verwandte Anleitungen

- [Save to dosya installieren und verbinden](/extension/install-and-connect)
- [Freigabelink erstellen](/sharing/create-link)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)

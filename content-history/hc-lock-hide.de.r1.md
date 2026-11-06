---
{
  "articleId": "hc-lock-hide",
  "locale": "de",
  "revision": 1,
  "title": "Dateien sperren oder verbergen und Zugriff verstehen",
  "summary": "Wählen Sie reine Ansicht, Passwortsperre oder rollenabhängiges Verbergen. Erfahren Sie, wie die Einstellungen Workspace-Zugriff und Freigabelinks beeinflussen.",
  "category": "files",
  "articleSlug": "lock-and-hide",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Dateiseite, Sperr- und Verbergungsdialoge, Web-/API-Quellcode und gezielte Zugriffstests am 2026-10-12 geprüft. Screenshots nutzen einen isolierten lokalen Inhaber-Workspace mit kontrollierten Testdaten der aktuellen API und erfundenen Mitgliedern. Bestätigt: entsperrter Zustand, reine Ansicht und Passwortmodus, mindestens acht Passwortzeichen, einstündiges Entsperren, Verbergen vor allen, einzelnen Mitgliedern und Rollen, hide-files-Berechtigung, geerbte Ordnerbeschränkungen und Ausschluss verborgener oder vollständig gesperrter Unterelemente aus Ordnerfreigaben. Keine Dateien aus dem Produktivbetrieb oder echten Empfängerkonten verwendet. Begrenzte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/[id]/editor-config.ts, apps/api/src/lib/repo/file-rename.ts, file-move.ts und file-delete.ts geprüft. Die temporäre Lesefreigabe nach Eingabe des Sperrpassworts ändert den eigenen Sperrmodus nicht und berechtigt nicht zu diesen Änderungen. Vergleichstabelle präzisiert. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Zugriffsänderung im Produktivbetrieb.",
  "related": [
    "hc-file-comments",
    "hc-folder-link",
    "hc-named-recipients",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Datei sperren",
    "Datei verbergen",
    "nur ansehen",
    "Passwortsperre",
    "vor Mitgliedern verborgen",
    "vor Rollen verborgen",
    "Ausschlüsse bei Ordnerfreigaben",
    "Dateizugriff"
  ],
  "sourceRevision": 2,
  "sourceHash": "059013c560ba553e28a9b14c357dc8a8f52fdd3cbdc1d20125b1ac0f80d4f407"
}
---
Sperren bestimmt, was jemand mit einem gefundenen Element tun kann. Verbergen bestimmt, ob ausgewählte Workspace-Mitglieder es überhaupt finden oder öffnen können. Nutzen Sie **Nur ansehen** oder **Passwort**, wenn es mit engeren Zugriffsregeln sichtbar bleiben soll. Wählen Sie **Verbergen**, wenn es für alle, bestimmte Mitglieder oder Rollen verschwinden soll.

Diese Aktionen begrenzen den gewöhnlichen Zugriff. Sichtbare Bildschirminhalte lassen sich weiterhin fotografieren oder erfassen. Reiner Ansichtszugriff verhindert keine Screenshots.

## Vor dem Start

- Wählen Sie den richtigen Workspace. Nutzen Sie für Rollenvergleiche ein unkritisches Beispielelement.
- Ihre Rolle braucht die passende Sperr- oder Verbergungsberechtigung. Fehlt die Aktion im Dateimenü, lassen Sie Ihre Rolle von einem Workspace-Inhaber oder Admin prüfen.
- Entscheiden Sie, ob Sie Downloads verhindern, ein Passwort verlangen oder das Element vor bestimmten Mitgliedern verbergen möchten. Dafür gibt es unterschiedliche Aktionen.
- Prüfen Sie bestehende Freigabelinks. Eine vollständige Passwortsperre blockiert Links zum Element, solange sie besteht. Reine Ansicht und Verbergung wirken anders.

## Sperrmodus wählen

1. Öffnen Sie **Dateien** und suchen Sie die Datei oder den Ordner.
2. Wählen Sie im Menü **Sperren**. Bei bestehender Sperre kann dort **Entsperren** stehen. Es öffnet sich derselbe Zugriffsdialog.
3. Wählen Sie einen der drei Modi:
   - **Entsperrt** erlaubt Personen mit bestehendem Zugriff das Öffnen, Herunterladen und Bearbeiten.
   - **Nur ansehen** erlaubt Vorschau, blockiert aber Download und Bearbeitung. Bei Ordnern dürfen Mitglieder Inhalte durchsuchen und ansehen, aber nicht herunterladen.
   - **Passwort** verlangt ein Passwort zum Öffnen. Ein vollständig gesperrter Ordner verhindert auch das Hinzufügen neuer Inhalte.
4. Geben Sie für **Passwort** mindestens acht Zeichen ein. Ein neues Passwort ersetzt das bisherige.
5. Übernehmen Sie die Änderung und prüfen Sie, ob das Sperrsymbol in der Zeile erscheint.

<figure class="help-screenshot">
  <a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dialog Lock file zum erfundenen PDF Launch review mit Unlocked, View only und Password. View only ist ausgewählt." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie das benötigte Zugriffsverhalten. View only lässt das Element sichtbar, verhindert aber Download und Bearbeitung. Password verlangt vor dem Öffnen ein Passwort. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Ein angenommenes Passwort gewährt dem Mitglied eine Stunde Zugriff. Die gespeicherte Sperre bleibt bestehen. Bei Dateien erlaubt diese Lesefreigabe nicht jede Änderung: Der aktuelle Editor lehnt den eigenen Modus **Passwort** ab. Bei einer eigenen Sperre werden Umbenennen, Verschieben und Löschen verweigert, bis eine berechtigte Person sie aufhebt. Eine vollständige Ordnersperre gilt auch für den gesamten Unterbaum. Heben Sie die Sperre auf, wenn der gewöhnliche Workspace-Zugriff wieder gelten soll.

## Element vor Workspace-Mitgliedern verbergen

1. Wählen Sie im Elementmenü **Verbergen**.
2. Wählen Sie die Sichtbarkeitsregel:
   - **Sichtbar** hebt die Verbergung auf.
   - **Für alle verborgen** verbirgt das Element vor gewöhnlichen Mitgliedern, die verborgene Elemente nicht verwalten dürfen.
   - **Für bestimmte Mitglieder verborgen** erlaubt die Auswahl einzelner Workspace-Mitglieder.
   - **Für bestimmte Rollen verborgen** gilt für alle Mitglieder mit einer ausgewählten Rolle.
3. Wählen Sie bei Mitgliedern oder Rollen mindestens ein Ziel. Sich selbst oder Ihre eigene Rolle können Sie im Dialog nicht auswählen.
4. Wählen Sie **Anwenden**.
5. Öffnen Sie **Dateien → Ausgeblendet**, um verwaltbare Elemente zu prüfen. Vergleichen Sie das Ergebnis anschließend als betroffenes Testmitglied.

<figure class="help-screenshot">
  <a href="/screenshots/file-hide-by-role-2026-10-12.webp"><img src="/screenshots/file-hide-by-role-2026-10-12.webp" alt="dosya-Dialog Hide file mit Hidden from specific roles und der ausgewählten erfundenen Rolle Contractor." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Rollenabhängiges Verbergen entfernt das Element für Mitglieder der ausgewählten Rolle. Mitglieder mit Berechtigung zum Verwalten verborgener Dateien sehen diese weiterhin. <a href="/screenshots/file-hide-by-role-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Zugriffsgrenzen im Vergleich

| Einstellung | In Dateien sichtbar | Vorschau | Download oder Bearbeitung | Bestehende Freigabelinks |
| --- | --- | --- | --- | --- |
| Entsperrt | Ja, bei gewöhnlichem Zugriff | Ja | Ja, sofern die Rolle es erlaubt | Gelten mit ihren eigenen Einstellungen weiter |
| Nur ansehen | Ja | Ja | Kein Download und keine Bearbeitung über das geschützte Element | Nur Vorschau. Bildschirmaufnahmen bleiben möglich |
| Passwort | Ja, mit Sperrkennzeichnung | Erst nach Entsperren | Download nach Entsperren mit den nötigen Berechtigungen. Änderungen können weiter die Aufhebung der Sperre erfordern | Blockiert, solange das Ziel vollständig gesperrt ist |
| Verborgen | Nicht für betroffene Betrachter | Nein | Nein | Verborgene oder gesperrte Unterelemente fehlen in Ordnerfreigaben. Direkter Zugriff wird ebenfalls geprüft |

Rollenberechtigungen, Ordnerbeschränkung und Regeln übergeordneter Ordner gelten in jeder Zeile weiter. Sperren oder Verbergen kann keinen vorher fehlenden Zugriff gewähren.

## Ordnerfreigaben und verborgene Unterelemente

Beim Erstellen eines Ordnerfreigabelinks zeigt der Freigabedialog die Anzahl ausgeschlossener verborgener oder gesperrter Unterelemente. Der Link kann für die übrigen Inhalte erstellt werden. Eine verborgene Datei wird daher nicht allein dadurch sichtbar, dass ein übergeordneter Ordner freigegeben wurde.

Das gilt auch, wenn ein Element erst nach der Linkerstellung verborgen oder vollständig gesperrt wird. Öffentlicher Freigabezugriff wird erneut geprüft. Der ursprüngliche Link ist kein bleibender Weg, den Schutz zu umgehen.

## Erwartetes Ergebnis

Der gewählte Sperrmodus ändert zulässige Aktionen, ohne die Workspace-Mitgliedschaft auszuweiten. Eine gezielte Verbergungsregel entfernt Element und geschützte Unterelemente für betroffene Mitglieder und aus Freigaben. Berechtigte Verwalter verborgener Dateien sehen sie weiterhin, um Regeln ändern oder aufheben zu können.

## Fehlerbehebung

**Sperren oder Verbergen fehlt.** Ihrer Rolle könnte die Berechtigung fehlen, das Element unter Gelöscht liegen oder die Ansicht die Änderung nicht unterstützen. Kehren Sie zur aktuellen Dateiansicht zurück und lassen Sie Ihre Rolle von einem Inhaber prüfen.

**Ein Mitglied sieht das verborgene Element weiterhin.** Prüfen Sie, ob die aktuelle Rolle oder das genaue Konto des Mitglieds als Ziel ausgewählt ist. Wer verborgene Dateien verwalten darf, sieht sie absichtlich weiter. Regeln übergeordneter und untergeordneter Elemente können abweichen. Prüfen Sie die ganze Ordnerkette.

**Ein Ordnerlink enthält weniger Dateien als erwartet.** Öffnen Sie Teilen erneut und lesen Sie die Anzahl der ausgeschlossenen Elemente. Verborgene und vollständig gesperrte Unterelemente werden ausgelassen. Heben Sie nur den gewünschten Schutz auf und erstellen oder testen Sie den Link erneut.

**Ein Passwort funktioniert nicht mehr.** Prüfen Sie, ob eine andere berechtigte Person die Sperre geändert oder entfernt hat. Passwörter werden ersetzt, nicht als Liste behalten. Nutzen Sie das aktuelle Passwort. Eine Entsperrfreigabe endet nach einer Stunde.

**Nur ansehen erlaubt weiterhin Screenshots.** Das ist vorgesehen. Der Modus sperrt unterstützte Download- und Bearbeitungswege. Bildschirmaufnahmefunktionen oder Kameras anderer Geräte kann er nicht steuern.

## Häufige Fragen

### Kann eine verborgene Datei in einer Ordnerfreigabe erscheinen?

Für Betrachter ohne Sichtberechtigung sollte sie ausgeschlossen sein. Der Ordnerfreigabedialog zeigt die verborgenen und gesperrten Unterelemente, die nicht enthalten sind.

### Verhindert Nur ansehen Bildschirmaufnahmen?

Nein. Der Modus blockiert unterstützte Download- und Bearbeitungsaktionen und erlaubt weiter die Vorschau. Sichtbare Bildschirminhalte lassen sich weiterhin erfassen.

### Ist Verbergen dasselbe wie Löschen?

Nein. Das Element bleibt aktiv im Workspace. Verbergen steuert die Sichtbarkeit. Gelöscht bezeichnet den wiederherstellbaren Papierkorbzustand.

## Weitere Anleitungen

- [Dateien kommentieren und Antworten verwalten](/files/comments-and-replies)
- [Ordner per Link freigeben](/sharing/folder-link)
- [Mit benannten E-Mail-Empfängern teilen](/sharing/named-recipients)
- [Identische Dateien vor dem Entfernen von Kopien prüfen](/files/review-duplicates)
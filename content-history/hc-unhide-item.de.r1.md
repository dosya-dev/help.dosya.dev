---
{
  "articleId": "hc-unhide-item",
  "locale": "de",
  "revision": 1,
  "title": "Verborgenes Element wieder sichtbar machen",
  "summary": "Wählen Sie Sichtbar für eine verborgene Datei oder einen Ordner. Behalten Sie andere Zugriffsregeln bei und prüfen Sie, ob ein übergeordneter Ordner das Element weiter verbirgt.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 Quellcode anhand von apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts und apps/api/src/lib/repo/types.ts geprüft. Bestätigt: Einblenden/Sichtbar/Anwenden, hide_files-Berechtigung, genaue Fehler und Meldungen, atomisches Löschen der Regeln, 200-Ziele-Obergrenze, privilegierte Sichtbarkeit und Verbergung durch übergeordnete Ordner. Nur lokaler Quellcode und gezielte Tests. Keine Sichtbarkeitsregel im Produktivbetrieb geändert.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "Element einblenden",
    "Datei- und Ordnerschutz",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Einblenden entfernt nur die eigene Verbergungsart und Zielgruppenregeln des gewählten Elements. Es schafft keine Workspace-Mitgliedschaft, erweitert keine Ordnerbeschränkung, hebt keine Sperre auf und übergeht keinen verborgenen übergeordneten Ordner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Einblenden: Elementmenü, Visible, Apply und getrennte Sichtbarkeitsprüfung als betroffenes Mitglied." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie mit **Visible** die eigene Verbergungsregel des Elements. Prüfen Sie das Ergebnis anschließend mit einem tatsächlich ausgeschlossenen Konto. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich mit einem Konto an, dessen Rolle **Dateien und Ordner ausblenden** umfasst. Diese Berechtigung erlaubt auch, verborgene Elemente zu sehen, die gewöhnliche Mitglieder nicht sehen.
2. Klicken Sie unter **Dateien** mit der rechten Maustaste auf die verborgene Datei oder den Ordner und wählen Sie **Einblenden**. Der Dialog heißt weiter **datei ausblenden?** oder **ordner ausblenden?**, denn derselbe Dialog dient zum Verbergen und Einblenden.
3. Prüfen Sie die aktive Auswahl: **Für alle verborgen**, **Für bestimmte Mitglieder verborgen** oder **Für bestimmte Rollen verborgen**. Bei Mitgliedern und Rollen erscheinen die aktuellen Ziele.
4. Wählen Sie **Sichtbar** mit der Beschreibung **Für alle sichtbar** und dann **Anwenden**. Der Server setzt `hidden_mode: none`, entfernt die Verbergungsmarkierung, Angaben zur einrichtenden Person und zum Einrichtungszeitpunkt sowie die Zielregeln dieses Elements in derselben Aktion.
5. Warten Sie auf die Erfolgsmeldung. Auch bei Ordnern lautet sie derzeit **Datei eingeblendet** und **Diese Datei ist jetzt für alle sichtbar.** Das bestätigt die Sichtbarkeitsänderung, keinen Wechsel des Elementtyps.
6. Laden Sie als zuvor betroffenes Mitglied den Ordner neu, der das Element enthält. Die Zeile soll nur erscheinen, wenn auch gewöhnlicher Workspace-, Rollen- und Ordnerzugriff besteht.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Schutzreferenz zum Unterscheiden von Sichtbarkeitsregeln und separaten Modi Unlocked, View only und Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sichtbarkeit und Sperrmodi sind unabhängig. Einblenden lässt bestehenden Schutz durch **View only** oder **Password** unverändert. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Fehlt die Zeile weiter, prüfen Sie alle übergeordneten Ordner. Deren Verbergungsregel filtert das Unterelement weiter, auch wenn dieses selbst **Sichtbar** ist. Prüfen Sie außerdem, ob das Testmitglied auf einen anderen zugewiesenen Stammordner beschränkt ist und seine Rolle **Dateien aufrufen** enthält.

Ohne **Dateien und Ordner ausblenden** meldet die API bei Dateien `You don't have permission to hide files`, bei Ordnern `You don't have permission to hide folders`. Vor der Berechtigungsangabe wird ein vor der anfragenden Person verborgenes Ziel bewusst als `File not found` oder `Folder not found` gemeldet. `Access denied` bedeutet fehlende Workspace-Mitgliedschaft.

Ändern Sie eine gezielte Regel, statt sie zu entfernen, verlangt die Oberfläche mindestens ein Mitglied oder eine Rolle und sperrt Ihr eigenes Konto samt Rolle als Ziel. Die API meldet `You must select at least one user` oder `You must select at least one role`. Gespeichert werden höchstens 200 Ziele. Beachten Sie diese Grenzen, wenn Sie die Zielgruppe eingrenzen, statt das Element vollständig sichtbar zu machen.

Sie können das Element erneut verbergen. Die erweiterte Sichtbarkeit gilt aber sofort für alle ansonsten berechtigten Mitglieder, die die entfernte Regel ausgeschlossen hatte. Prüfen Sie die Zielgruppe vor **Anwenden**, besonders bei Ordnern, deren Unterelemente die Sichtbarkeit erben.

## Erwartetes Ergebnis

Das Element hat keine eigene Verbergungsregel mehr. Alte Zielgruppen sind entfernt und berechtigte Mitglieder können es nach dem Neuladen auflisten. Verbergung übergeordneter Ordner, Sperren, Mitgliedschaftsgrenzen und Rollenbeschränkungen steuern den Zugriff weiter.

## Weitere Anleitungen

- [Dateien sperren und verbergen](/files/lock-and-hide)
- [Workspace-Richtlinien](/workspaces/policies)
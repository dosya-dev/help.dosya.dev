---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "de",
  "revision": 1,
  "title": "Auf einen Dateikommentar antworten",
  "summary": "Antworten Sie unter einem Dateihauptkommentar und nutzen Sie Erwähnungen innerhalb der Grenzen. Beheben Sie Zugriffsänderungen und Sendefehler ohne doppelte Beiträge.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts und Kommentar-Endpunkttests geprüft. Keine Kommentare im Produktivbetrieb gesendet. Begrenzte Nachprüfung der Löschbestätigung am 2026-10-22: apps/mobile/app/comments.tsx zeigt ConfirmDialog mit Warnung vor mitgelöschten Antworten. apps/web/src/components/comments/comments-panel.tsx und apps/web/src/pages/comments.tsx löschen direkt ohne Bestätigung. lastReviewed der vollständigen Artikelprüfung unverändert.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "auf Dateikommentar antworten",
    "Dateikommentare und Antworten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
Eine Antwort gehört zum selben Dateiverlauf wie ihr übergeordneter Kommentar. Der Browser ordnet Antworten unter einem Hauptkommentar an. Mobil bleibt die flache Chatansicht mit Zitat des übergeordneten Kommentars.

Sie brauchen aktuelle Workspace-Mitgliedschaft, Dateiseitenzugriff und Sichtbarkeit der Zieldatei. Ordnerbeschränkung, Verbergung und ein noch nicht entsperrter übergeordneter Ordner mit vollständiger Sperre können den Zugriff verhindern.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Auf Dateikommentar antworten: von Reply über die Leiste Replying to zum verschachtelten Ergebnis im Browser." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie den Entwurf dem richtigen übergeordneten Kommentar zu, senden Sie einmal und prüfen Sie Einrückung oder Zitat. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie die Dateivorschau und wählen Sie **Kommentare**. Wählen Sie mobil **Kommentare** im Dateiaktionsmenü.
- Prüfen Sie den Dateinamen und den Autor des übergeordneten Kommentars vor dem Schreiben.
- Ein Kommentar darf höchstens 5.000 Zeichen enthalten. Der Zähler erscheint nach 4.500 Zeichen. Bei leerem oder zu langem Text ist Senden deaktiviert.

## Schritte

1. Wählen Sie im Browser **Antworten** unter dem Hauptkommentar. Antworten selbst bieten dort keine weitere Antwortschaltfläche.
2. Wählen Sie mobil die Antwortaktion der gewünschten Nachrichtenblase. Dort kann jeder sichtbare Kommentar als übergeordneter Kommentar dienen.
3. Prüfen Sie, ob das Eingabefeld **Antwort an NAME** zeigt. Bei falscher Person wählen Sie im Browser **Abbrechen**, mobil **Antwort abbrechen**.
4. Schreiben Sie die Antwort. Im Browser startet @ nach 150 ms Eingabepause die Suche nach berechtigten Personen. Höchstens 20 verschiedene andere Mitglieder können übermittelt werden.
5. Wählen Sie im Browser **Senden** oder drücken Sie Enter. Shift+Enter fügt einen Zeilenumbruch ein. Mobil tippen Sie auf **Kommentar senden**.
6. Warten Sie vor dem Verlassen der Datei auf Erfolg. Der Browser ergänzt den zurückgegebenen Kommentar im Verlauf. Mobil werden Eingabefeld und Antwortauswahl erst nach Serverannahme geleert und der Verlauf neu geladen.

Antworten können keinen Zeit- oder PDF-Seitenanker tragen. Der Server entfernt äußere Leerzeichen und prüft den übergeordneten Kommentar in derselben Datei. Ist er gelöscht oder anderweitig zugeordnet, antwortet der Server mit 404 und „Parent comment not found“. Erwähnte Personen ohne Dateizugriff werden still ausgelassen, damit beschränkte Mitgliedschaften nicht offengelegt werden.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Dateikommentarbereich mit einer eingerückten Antwort unter ihrem ausgewählten Hauptkommentar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Im Browser zeigt die Einrückung den übergeordneten Kommentar. Mobil steht stattdessen ein zitierter Ausschnitt in der Antwortblase. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die angenommene Antwort erscheint einmal mit dem angemeldeten Autor und Bezug zum übergeordneten Kommentar. Im Browser steht sie unter dem Hauptkommentar. Mobil zitiert sie Autor und Textausschnitt.

Sie können Ihre Antwort durch Löschen entfernen. Vorsicht beim Löschen eines Hauptkommentars: Mobil warnt eine Bestätigung vor mitgelöschten Antworten. Die Webaktionen fragen nicht nach. Der Server entfernt den gesamten Teilbaum.

## Fehlerbehebung

**Die Diskussion lädt nicht.** Im Browser erscheint **Kommentare ließen sich nicht laden**, mobil **Diese Unterhaltung konnte nicht geladen werden.** Prüfen Sie Workspace, Dateiseitenzugriff, Zielsichtbarkeit und Ordnerentsperrung vor einem erneuten Versuch.

**Senden bleibt deaktiviert.** Entfernen Sie reinen Leerraum oder kürzen Sie die bereinigte Antwort auf höchstens 5.000 Zeichen.

**Senden scheitert.** Beide Clients behalten Text und ausgewählten Antwortbezug bei. Lesen Sie die Fehlermeldung, beheben Sie Zugriffs- oder Verbindungsfehler und senden Sie einmal, statt den Entwurf doppelt zu übermitteln.

## Weitere Anleitungen

- [Datei kommentieren](/files/comments-and-replies)
- [Dateivorschau](/files/preview-files)
---
{
  "articleId": "hc-hide-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner vor ausgewählten Rollen verbergen",
  "summary": "Verbergen Sie einen Ordner vor allen, einzelnen Mitgliedern oder Rollen. Prüfen Sie geerbte Sichtbarkeit, Berechtigungen, Zielobergrenzen und das spätere Einblenden.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts und apps/api/src/lib/hidden/rest-gate.ts im Quellcode geprüft. Produktivverhalten nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "Ordner verbergen",
    "Datei- und Ordnerschutz",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Verbergen ändert, wer Ordner und Unterelemente finden kann. Es ist vom Sperren getrennt: Es entsteht kein Passwort. Betrachter, vor denen der Ordner nicht verborgen ist, können ihn weiter nutzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Übersicht in heller Darstellung: Hide folder, Rollenauswahl, Prüfung als Mitglied und Neuladen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt Hide folder, Rollenauswahl, einen Test als berechtigtes Mitglied und das erneute Öffnen der Ansicht nach der Änderung. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Verfügbare Modi**

Der Dialog **ordner ausblenden?** bietet **Sichtbar**, **Für alle verborgen**, **Für bestimmte Mitglieder verborgen** und **Für bestimmte Rollen verborgen**. Gezielte Modi akzeptieren bis zu 200 Mitglieder oder Rollen. Ihr eigenes Konto und Ihre Rolle sind als Ziele deaktiviert, damit Sie den Ordner nicht absichtlich vor Ihrer aktuellen Identität verbergen. Sie brauchen die Berechtigung **Dateien und Ordner ausblenden**. Sonst meldet die API **You don't have permission to hide folders**.

## Schritte

1. Prüfen Sie unter **Dateien** den genauen Ordnerpfad und die Personen oder Rollen, vor denen der Ordner verborgen werden soll. Unterelemente erben die Regel.
2. Wählen Sie im Ordnermenü die Verbergungsaktion und den engsten passenden Modus.
3. Wählen Sie bei gezielten Modi mindestens ein Mitglied oder eine Rolle. Bei leerer Auswahl zeigt das Webformular **Wählen Sie mindestens ein Mitglied aus.** oder **Wählen Sie mindestens eine Rolle aus.** Die API kann **You must select at least one user** oder **You must select at least one role** melden.
4. Wählen Sie **Anwenden**. Die aktuelle Erfolgsmeldung verwendet auch bei Ordnern **Datei ausgeblendet** und **Diese Datei ist jetzt ausgeblendet.**
5. Melden Sie sich als betroffenes und als nicht betroffenes Mitglied an. Laden Sie **Dateien**, Suche, Kartenergebnisse und direkte Ordnernavigation neu, um beide Ergebnisse zu prüfen.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Sperrdialog mit Unlocked, View only und Password, getrennt vom Verbergen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der gezeigte Sperrdialog gehört zu einer anderen Schutzfunktion. Verbergen steuert das Finden. Die sichtbaren Sperrmodi regeln die Nutzung zugänglicher Inhalte. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Sichtbarkeit und Wiederherstellung**

Betroffene Mitglieder können **Folder not found** statt einer Erklärung sehen. So gibt die Oberfläche keinen verborgenen Namen preis. Für Mitglieder mit der besonderen Berechtigung für verborgene Elemente bleiben diese sichtbar. Sperrmodi, zugewiesene Stammordner und Workspace-Rollen gelten unabhängig weiter für alle Personen mit Sichtzugriff.

Verbergen lässt sich rückgängig machen. Öffnen Sie als berechtigte Person den Dialog erneut, wählen Sie **Sichtbar**, wenden Sie die Änderung an und bitten Sie das Mitglied, die Ansicht neu zu laden. Es werden weder Inhalte in den Papierkorb verschoben noch Daten gelöscht. Eine zu breite Regel kann aber sofort einen ganzen Unterbaum aus Listen und Navigation betroffener Mitglieder entfernen.

## Erwartetes Ergebnis

Ordner und Unterelemente verschwinden nur für die gewählte Zielgruppe und bleiben für berechtigte Betrachter sichtbar. Nach dem Wechsel zu Sichtbar und dem Neuladen der Clients erscheinen sie wieder.

## Weitere Anleitungen

- [Dateien sperren und verbergen](/files/lock-and-hide)
- [Workspace-Richtlinien](/workspaces/policies)
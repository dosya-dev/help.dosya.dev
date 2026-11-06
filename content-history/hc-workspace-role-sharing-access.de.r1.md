---
{
  "articleId": "hc-workspace-role-sharing-access",
  "locale": "de",
  "revision": 1,
  "title": "Freigabeberechtigungen einer benutzerdefinierten Rolle festlegen",
  "summary": "Richten Sie Erstellen, Ansehen, Verwalten und Auswerten von Links in einer benutzerdefinierten Rolle ein. Testen Sie die genauen Bedienelemente eines Mitglieds.",
  "category": "workspaces",
  "articleSlug": "workspace-role-sharing-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Repository-Belege geprüft: Freigabeschalter des Rollen-Editors, Datei-/Freigabeseitenzugriff, Linkinhaberschaft, Analyse-/Widerrufstests und Rollenmitteilungen. Keinen aktiven Link geändert.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "Workspace-Rolle mit Freigabeberechtigungen",
    "benutzerdefinierte Freigabeberechtigungen",
    "Freigabelink-Analysezugriff",
    "Dateifreigabe im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "7b2110e18332c44c3dd9357c6fc5d372c53650b1e649fc5aa2d48d6832f4d9c8"
}
---
Vier Schalter trennen die Freigabeberechtigungen. So kann eine Rolle Links erstellen, ohne alle Links anderer Mitglieder zu sehen, oder Workspace-weite Links prüfen, ohne sachfremde Dateiverwaltung zu erlauben. Richten Sie diese Schalter gemeinsam ein und testen Sie sie mit einem Mitgliedskonto.

<figure class="help-screenshot"><a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp" alt="Vier Rollenschalter für Teilen unter Dateien, Sichtbarkeit der Freigabeseite, Linkverwaltung und Analysen kombinieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kombinieren Sie Freigabeaktionen und Seitenzugriff danach, ob die Rolle Links erstellt, eigene verwaltet oder alle prüft. <a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen wählen

In **Neue benutzerdefinierte Rolle** oder **Bearbeitung der benutzerdefinierten Rolle**:

- **Freigabelinks erstellen** zeigt Freigabeaktionen und erlaubt öffentliche oder private Links zu zugänglichen Dateien und Ordnern.
- **Eigene Freigabelinks ansehen** erlaubt Statistiken eigener Links sowie deren Bearbeitung und Widerruf.
- **Alle Freigabelinks ansehen** zeigt Links aller Workspace-Mitglieder und erlaubt Verwaltung und Analysen fremder Links.
- **Freigaben aufrufen** öffnet die Freigabeseite. Ohne dies bleibt sie trotz anderer Freigabeberechtigungen gesperrt.

Seiten- und Aktionszugriff sind unabhängig. Mit **Dateien aufrufen** und **Freigabelinks erstellen** darf ein Mitglied unter Dateien **Teilen** nutzen, auch ohne **Freigaben aufrufen**. Umgekehrt zeigt **Freigaben aufrufen** allein keine Linkzeilen. Dafür braucht die Rolle auch **Eigene Freigabelinks ansehen** oder **Alle Freigabelinks ansehen**.

Nutzen Sie **Eigene Freigabelinks ansehen** für normale Linkersteller. Ergänzen Sie **Alle Freigabelinks ansehen** nur bei Verantwortung für organisationsweite Linkprüfungen. Ausgeblendete Elemente können den Ziellink aus der Ansicht des Mitglieds entfernen. Eine vollständige Sperre kann die Empfänger-URL unzugänglich machen. Umfassende Linksichtbarkeit umgeht weder Ausblenden noch Sperren.

## Schritte

1. Öffnen Sie **Workspace-Einstellungen**. Suchen Sie unter **Vorhandene Rollen** die benutzerdefinierte Rolle und wählen Sie **Bearbeiten**.
2. Aktivieren Sie unter **Freigabe** je nach obiger Verantwortung **Freigabelinks erstellen**, **Eigene Freigabelinks ansehen** oder **Alle Freigabelinks ansehen**.
3. Erlauben Sie unter **Seitenzugriff** den Zugriff **Freigaben aufrufen**, wenn das Mitglied die Workspace-Linkübersicht nutzen soll.
4. Prüfen Sie **Dateien aufrufen** und **Dateien herunterladen** gesondert. Freigabeberechtigungen erlauben nicht automatisch Durchsuchen oder Herunterladen von Dateien.
5. Wählen Sie **Speichern** und prüfen Sie **Rolle aktualisiert — Die Rolle und ihre Berechtigungen wurden gespeichert.**
6. Laden Sie dosya in der Sitzung eines Rolleninhabers neu. Öffnen Sie **Dateien** und **Freigabe**.
7. Erstellen Sie nur bei vorgesehenem **Freigabelinks erstellen** einen Testlink. Prüfen Sie dessen Analysen, Bearbeitung und Widerruf.
8. Prüfen Sie bei vorgesehenem **Alle Freigabelinks ansehen** einen kontrollierten Link eines anderen Mitglieds. Andernfalls muss er fehlen oder abgelehnt werden.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Rollen-Editor mit Freigabe- und Seitenzugriffsgruppen für Linkerstellung, Sichtbarkeit und Zugriff auf die Freigabeseite." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Freigabeberechtigungen regeln Linkaktionen. Freigaben aufrufen regelt den Zugang zur Seite mit der Linkliste. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verwaltungsregeln und Wirkung

Rollenbearbeitung braucht **Rollen verwalten**. Neue Berechtigungen dürfen die eigenen nicht überschreiten. Eine abgelehnte Speicherung meldet **You can't grant permissions you don't hold yourself: ...**, markiert unzulässige Zeilen und wendet deren Vergaben nicht an.

Definitionsänderungen betreffen alle Rolleninhaber statt nur ein Mitglied. Ändert sich mindestens eine Berechtigung, erhalten sie die App-Mitteilung **Your permissions in _workspace_ changed** mit bearbeitender Person, Rolle, gewonnenen und entzogenen Fähigkeiten. Freigabeentzug kann laufende Arbeit unterbrechen. Lassen Sie vor der Prüfung neu laden.

Eine andere befugte Rollenverwaltung kann die Änderung rückgängig machen. Der Zugriff wird zwischenzeitlich durchgesetzt. Widerruf eines Test-Freigabelinks ist endgültig. Dieselbe öffentliche URL lässt sich nicht wiederherstellen. Nutzen Sie daher einen Testlink statt eines aktiven Empfängerlinks.

## Testfehler klären

- Fehlendes **Teilen** bedeutet meist deaktiviertes **Freigabelinks erstellen** oder eine unzugängliche Dateiseite.
- Eine leere oder gesperrte Seite **Freigabe** kann auf deaktiviertes **Freigaben aufrufen** oder beide fehlenden Ansichtsberechtigungen hinweisen.
- Eigene Linkanalysen brauchen **Eigene Freigabelinks ansehen** oder umfassenderes **Alle Freigabelinks ansehen**.
- Fremde Links bearbeiten, auswerten oder widerrufen braucht **Alle Freigabelinks ansehen**. Inhaberschaft mit **Eigene Freigabelinks ansehen** deckt nur eigene Einträge ab.
- Bleiben alte Bedienelemente nach Speichern, laden Sie die Mitgliedssitzung neu. Testen Sie nach Erneuerung des Berechtigungs-Caches erneut.

## Erwartetes Ergebnis

Das Testmitglied erstellt Links, öffnet die Freigabeseite, prüft Analysen und verwaltet Einträge nur im Umfang der vier Schalter. Fremde Links bleiben ohne Workspace-weite Sichtbarkeit zurückgehalten.

## Weitere Anleitungen

- [Rollen verstehen](/workspaces/roles)
- [Mitgliedsrolle ändern](/workspaces/workspace-change-role)

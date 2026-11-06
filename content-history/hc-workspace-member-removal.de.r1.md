---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "de",
  "revision": 1,
  "title": "Mitglied entfernen, Workspace verlassen oder löschen",
  "summary": "Wählen Sie die passende Aktion: anderes Mitglied entfernen, selbst den Workspace verlassen, Inhaberschaft übertragen oder die geschützte Workspace-Löschung abschließen.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Team-Dialog zum Entfernen von Mitgliedern, Kritischer Bereich der Workspace-Einstellungen und geschützte Workspace-Löschung am 2026-10-12 anhand lokaler aktueller Web-App und API geprüft. Screenshots nutzen isolierte Daten. Keine destruktive Produktionsaktion gesendet.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "Mitglied entfernen",
    "Workspace verlassen",
    "Workspace löschen",
    "Inhaberschaft übertragen",
    "Workspace-Löschung"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Wählen Sie die passende Aktion danach aus, wer gehen soll und ob der Workspace bestehen bleibt. Mitgliederentfernung erhält den Workspace. Verlassen entzieht Ihnen den eigenen Zugriff. Workspace-Löschung entfernt Dateien und zugehörige Daten nach geschützter Bestätigung endgültig.

Als Inhaber müssen Sie die Inhaberschaft zuerst an ein anderes Mitglied übertragen, wenn Sie nur selbst gehen wollen.

## Vor dem Start

- Wählen Sie den richtigen Workspace und prüfen Sie seinen Namen.
- Prüfen Sie aktive Uploads, Integrationen, Freigabelinks und Dateianfragen der austretenden Person.
- Klären Sie vorher, ob jemand eine andere Rolle, Inhaberschaft oder Ordnerzugriff braucht.
- Exportieren oder verschieben Sie alles, was nach Workspace-Löschung verfügbar bleiben muss.
- Halten Sie bei einer Zugriffsprüfung den aktuellen Kontext im Aktivitätsprotokoll fest.

## Anderes Mitglied entfernen

1. Öffnen Sie **Team** und suchen Sie die Person unter **Mitglieder**.
2. Prüfen Sie E-Mail-Adresse, Rolle und Ordnerumfang.
3. Wählen Sie rechts in der Zeile die Entfernungsaktion.
4. Prüfen Sie in **Mitglied entfernen** Namen und Warnung vor sofortigem Zugriffsverlust.
5. Wählen Sie **Entfernen**.
6. Die Person darf nicht mehr unter **Mitglieder** stehen.
7. Prüfen Sie zugehörige Integrationen, API-Schlüssel, offene Dateianfragen und Inhaberschaftsaufgaben auf gesonderten Bereinigungsbedarf.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="dosya-Bestätigung zum Entfernen von Maya Chen mit Warnung vor sofortigem Verlust des Workspace-Zugriffs." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Prüfen Sie den Namen vor Entfernen. Die Person verliert Workspace-Zugriff sofort. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Mit **Rollen verwalten** entfernen Sie Mitglieder ohne Inhaberschaft. Der Inhaber lässt sich über Team nicht entfernen.

## Workspace verlassen

1. Öffnen Sie **Einstellungen** des Workspace.
2. Wählen Sie in der Einstellungsnavigation **Kritischer Bereich**.
3. Suchen Sie **Workspace verlassen** und wählen Sie **Verlassen**.
4. Lesen Sie die Warnung vor sofortigem Zugriffsentzug auf alle Workspace-Dateien.
5. Bestätigen Sie erneut mit **Verlassen**.

Inhaber müssen vor dem Verlassen die Inhaberschaft übertragen. Soll der Workspace stattdessen beendet werden, prüfen Sie erst die endgültigen Folgen und folgen Sie dann der Löschanleitung.

## Inhaberschaft übertragen

1. Öffnen Sie als aktueller Inhaber **Einstellungen → Kritischer Bereich**.
2. Wählen Sie neben **Inhaberschaft übertragen** die Aktion **Übertragen**.
3. Wählen Sie ein bestehendes Mitglied ohne Inhaberschaft.
4. Bestätigen Sie die Übertragung.
5. Laden Sie Einstellungen neu. Die gewählte Person muss Inhaber sein, Ihr Konto ein normales Mitglied.
6. Verlassen Sie erst nach bestätigter Inhaberschaftsänderung.

## Workspace löschen

1. Öffnen Sie als Inhaber **Einstellungen → Kritischer Bereich**.
2. Wählen Sie neben **Workspace löschen** die Aktion **Löschen**.
3. Prüfen Sie die Vorschau mit Workspace-Name, Datei-, Speicher-, Ordner- und Mitgliederzahlen.
4. Beheben Sie alle Sperrgründe. Andere Mitglieder müssen entfernt oder die Inhaberschaft passend geregelt sein. Das Konto muss mindestens einen Workspace behalten.
5. Fordern Sie im nächsten Schritt den sechsstelligen E-Mail-Code an.
6. Geben Sie den Code aus dem Inhaberpostfach ein. Er gilt 15 Minuten.
7. Tippen Sie den Workspace-Namen exakt erneut ein.
8. Senden Sie die endgültige Löschung und warten Sie auf Abschluss oder Bestätigung ausstehender Bereinigung.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="Kritischer Bereich der dosya-Workspace-Einstellungen mit Inhaberschaft übertragen, Workspace verlassen und Workspace löschen." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie je nach Ziel Übertragen, Verlassen oder Löschen. Workspace-Löschung verlangt gesonderte Prüfung, E-Mail-Bestätigung und exakte Namenseingabe. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Nach dem Entfernen oder Verlassen kann das austretende Konto den Workspace nicht mehr öffnen. Workspace und übrige Mitglieder bleiben bestehen.

Nach der Inhaberschaftsübertragung wird das gewählte Mitglied Inhaber. Der frühere Inhaber behält die normale Mitgliedsrolle, bis er den Workspace verlässt oder entfernt wird.

Nach bestätigter Löschung ist der Workspace gesperrt. Die physische Bereinigung kann im Hintergrund weiterlaufen. Dateien, Ordner, Mitglieder, Freigabelinks, Dateianfragen, Kommentare und Versionsverlauf werden endgültig entfernt.

## Grenzen und endgültige Folgen

- Mitgliederentfernung löscht nicht den Workspace.
- Team-Mitgliedsaktionen können den Inhaber weder entfernen noch herabstufen.
- Der Inhaber muss vor dem Verlassen die Inhaberschaft übertragen.
- Workspace-Löschung ist endgültig. Support kann gelöschte Dateien nicht wiederherstellen.
- Andere Mitglieder blockieren die Löschung, bis sie entfernt oder die Inhaberschaft passend übertragen ist.
- Ein Konto darf seinen einzigen Workspace nicht löschen. Erstellen Sie vorher einen weiteren.
- Der Löschcode geht an den Inhaber und gilt 15 Minuten.
- Die letzte Namensbestätigung beachtet Groß-/Kleinschreibung.
- Einladungswiderruf ist etwas anderes als Entfernen eines aufgenommenen Mitglieds.

## Fehlerbehebung

**Die Entfernungsaktion fehlt.** Ihrer Rolle fehlt **Rollen verwalten**, es ist Ihre eigene Zeile oder das Ziel ist der Inhaber.

**Als Inhaber kann ich nicht gehen.** Übertragen Sie die Inhaberschaft zuerst an ein aktuelles Mitglied. Fehlt eine geeignete Person und sollen die Daten zerstört werden, prüfen Sie die Löschvoraussetzungen.

**Mitglieder blockieren die Löschung.** Entfernen Sie auf Team die anderen Mitglieder oder übertragen Sie die Inhaberschaft, wenn jemand den Workspace behalten soll.

**Mein einziger Workspace lässt sich nicht löschen.** Erstellen Sie zuerst einen weiteren. Ein Konto muss immer mindestens einen Workspace haben.

**Die Lösch-E-Mail fehlt.** Prüfen Sie Inhaberadresse und gefilterte E-Mails. Fordern Sie nach dem aktuellen Versuch einen neuen Code an. Bitten Sie niemanden, seinen Code öffentlich zu teilen.

**Der letzte Name stimmt nicht.** Kopieren Sie ihn aus der Löschvorschau und geben Sie ihn exakt mit gleicher Groß-/Kleinschreibung und gleichen Leerzeichen ein.

## Häufige Fragen

### Löscht die Entfernung die Uploads des Mitglieds?

Mitgliederentfernung entzieht den Zugriff, statt den Workspace zu löschen. Prüfen Sie vor der Entfernung die Inhaberschaft der Dateien und Integrationen des Mitglieds sowie deren Aufbewahrungsbedarf.

### Kann ich Verlassen rückgängig machen?

Es gibt kein selbstständiges Rückgängigmachen. Ein Mitglied mit Einladungsberechtigung muss Sie erneut einladen. Workspace-Regeln und Grenzen gelten weiter.

### Kann Support einen gelöschten Workspace wiederherstellen?

Nein. Laut Löschdialog können weder Sie noch dosya-Support die Dateien wiederherstellen.

## Weitere Anleitungen

- [Workspace-Aktivität und Protokolldetails lesen](/workspaces/activity)
- [Integrierte und benutzerdefinierte Workspace-Rollen wählen](/workspaces/roles)
- [Personen in einen Workspace einladen](/workspaces/invite-team)

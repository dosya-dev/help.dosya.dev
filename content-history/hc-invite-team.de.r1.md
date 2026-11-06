---
{
  "articleId": "hc-invite-team",
  "locale": "de",
  "revision": 1,
  "title": "Personen in einen Workspace einladen",
  "summary": "Öffnen Sie Team. Wählen Sie E-Mail-Einladung oder Einladungslink und eine Rolle. Prüfen Sie danach die Annahme.",
  "category": "workspaces",
  "articleSlug": "invite-team",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuellen Team-Einladungsdialog und offene Einladung am 2026-10-10 anhand isolierter lokaler App und API geprüft. Echte Screenshots geprüft. Offene Einladung per lokaler API mit Test-E-Mail-Adapter erstellt. Posteingangszustellung, Annahme, Linkbeitritte und Produktion wurden nicht im Browser geprüft.",
  "related": [
    "hc-create-link"
  ],
  "keywords": [
    "Team",
    "Workspace",
    "einladen",
    "Mitglieder",
    "Rollen",
    "E-Mail"
  ],
  "sourceRevision": 1,
  "sourceHash": "3224f23eb498449c179fdfe0deb61e1084da17e8d4077a430efb643f0b58c5cf"
}
---
Wählen Sie den gewünschten Workspace und öffnen Sie **Team** → **Zum Workspace einladen**. **E-Mail-Einladung** bindet an eine bestimmte Adresse. Mit **Einladungslink** treten Personen unter gewählter Rolle und Grenzen bei.

Eine Einladung fügt die Person erst nach Annahme als Mitglied hinzu. Das unterscheidet sich vom Link zu einer einzelnen Datei.

## Vor dem Start

- Melden Sie sich an und wählen Sie den richtigen Workspace in der Workspace-Auswahl. Prüfen Sie vor Versand dessen Namen auf **Team**.
- Sie brauchen die Berechtigung zum Einladen. Fragen Sie bei fehlendem **Zum Workspace einladen** den Inhaber nach Ihrer Rolle.
- Wählen Sie nötigen Zugriff. Die Auswahl bietet nur erteilbare Rollen. Sie dürfen keine fremden zusätzlichen Berechtigungen und keine Rolle **Inhaber** vergeben.
- Mitgliedergrenzen und E-Mail-Domain-Richtlinien können Einladung oder Beitritt beschränken. Lesen Sie Ablehnungen vor erneutem Versuch.

## Bestimmte E-Mail-Adressen einladen

1. **Team öffnen.** Wählen Sie **Team** in der Navigation oder [Team](https://app.dosya.dev/teams) nach Workspace-Wahl. Prüfen Sie den Namen in der Markierung.
2. **Einladung öffnen.** Wählen Sie **Zum Workspace einladen** neben dem Seitentitel. Sind nur Sie Mitglied, bietet der Leerzustand auch **Person einladen**. Beides öffnet denselben Dialog.
3. **E-Mail-Einladung wählen.** Wählen Sie in **Zum Workspace einladen** den Tab **E-Mail-Einladung**.
4. **Empfänger hinzufügen.** Geben Sie unter **E-Mail-Adressen** eine Adresse ein und drücken Sie Enter. Wiederholen Sie das je Person. Prüfen Sie die Adressmarken. Entfernen Sie falsche über die kleine Entfernungsaktion. Jede Adresse erhält eine eigene gebundene Einladung.
5. **Rolle wählen.** Alle in diesem Versand erhalten dieselbe Rolle. Senden Sie bei verschiedenen Rollen getrennte Gruppen. **Rolleninfo** erklärt integrierte Rollen. Eigene können auch wählbar sein.
6. **Einladungen senden.** Wählen Sie **Einladung senden**. Bei Erfolg erscheint **Einladungen gesendet**. Die E-Mail-Einladung gilt sieben Tage. Bei Teilerfolgen bleiben betroffene Adressen im Dialog, damit Sie sie korrigieren oder erneut senden können.
7. **Offene Einladungen prüfen.** Suchen Sie auf **Team** unter **Ausstehende Einladungen** die Adressen. Prüfen Sie Rolle und Gültigkeit. Versand allein macht niemanden zum Mitglied.
8. **Annehmen lassen.** Die Person öffnet die Einladung, prüft Workspace und Rolle und meldet sich mit der eingeladenen Adresse an oder erstellt damit ein Konto. Sie wählt **Accept invitation**. Laden Sie danach **Team** neu und prüfen Sie die Zeile unter **Mitglieder**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-2026-10-10.webp">
    <img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Einladungsdialog mit Beispieladresse: Markierung 1 zeigt E-Mail-Einladung, 2 die Rolle und 3 Einladung senden." width="454" height="426" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Wählen Sie E-Mail-Einladung. <strong>2.</strong> Prüfen Sie die Rolle für diese Empfänger. <strong>3.</strong> Wählen Sie Einladung senden. <a href="/screenshots/workspace-invite-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Einladungslink erstellen

1. **Dialog öffnen.** Wählen Sie auf **Team** die Aktion **Zum Workspace einladen** und dann **Einladungslink**.
2. **Rolle setzen.** Wählen Sie **Rolle für neue Mitglieder**. Jeder Beitritt erhält diese Rolle.
3. **Grenzen setzen.** Wählen Sie **Max. Nutzungsanzahl** und **Gültig bis**. Anfangs gelten **7 Tage**. Sie können auch andere angebotene Laufzeiten wählen. **Unbegrenzt** für die Nutzungszahl und **Nie** für die Gültigkeit sind möglich. Prüfen Sie beide Felder bewusst.
4. **Erstellen und kopieren.** Wählen Sie **Einladungslink erstellen**. Kopieren Sie unter **Weitergabe des Links** die URL über die Schaltfläche daneben. Senden Sie sie privat an vorgesehene Empfänger.
5. **Beitritte und Restnutzung prüfen.** **Einladungslinks** nennt Link, Rolle und Nutzungszahl. Empfänger müssen sich anmelden und annehmen. Domain- und Mitgliederregeln können den Beitritt trotz bestehendem Link verhindern.

Ein Einladungslink ist nicht an eine E-Mail-Empfängeradresse gebunden und lässt sich weiterleiten. Wählen Sie Rolle, Gültigkeit und Nutzungszahl entsprechend.

## Erwartetes Ergebnis

Bei E-Mail-Einladungen bleibt die Zeile unter **Ausstehende Einladungen** bestehen, bis die Einladung angenommen oder nicht mehr verfügbar ist. Nach erfolgreicher Annahme zeigt **Mitglieder** die Person mit der zugewiesenen Rolle.

Ein Einladungslink steht unter **Einladungslinks**. Seine Nutzungszahl steigt bei zulässigen Beitritten. Die Rolle bestimmt die Workspace-Berechtigungen des Mitglieds.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-pending-2026-10-10.webp">
    <img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Team mit offener E-Mail-Einladung: Markierung 1 zeigt collaborator@example.com, 2 die Aktion Widerrufen." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Prüfen Sie den Empfänger unter Ausstehende Einladungen. <strong>2.</strong> Widerrufen verhindert die Annahme dieser Einladung. Eine offene Zeile belegt weder Posteingangszustellung noch Annahme. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Offene Einladungen verwalten

Nutzen Sie unter **Ausstehende Einladungen** **Link kopieren**, um die adressgebundene Einladung selbst zu versenden, **Erneut senden** für eine weitere E-Mail oder **Widerrufen** zum Entwerten. Bei einem E-Mail-Widerruf öffnet sich **Einladung widerrufen?**. Prüfen Sie die Adresse und bestätigen Sie mit **Widerrufen**.

Unter **Einladungslinks** stoppt **Widerrufen** neue Beitritte über diesen Link. Diese Aktion wirkt direkt ohne E-Mail-Einladungsdialog. Widerruf entfernt keine schon aufgenommenen Mitglieder.

## Grenzen

- Erfolgreicher Versand belegt keine Posteingangszustellung. Prüfen Sie die offene Zeile und nutzen Sie bei Bedarf Kopieren oder erneutes Senden.
- E-Mail-Einladungen nimmt nur die eingeladene Adresse an. Einladungslinks nutzen einen anderen Beitritt.
- Einladungsaktionen übertragen keine Inhaberschaft. **Inhaber** ist keine Einladungsrolle.
- Der Dialog wählt eine Rolle, keine Ordnerbeschränkung. Mitglieder mit gesonderter Berechtigung zur Rollenverwaltung richten Ordnerzugriff danach ein. Nehmen Sie keine Ordnergrenze durch Einladung an.
- Tarif und Workspace-Richtlinien können Mitgliedschaft begrenzen. Einladungslinks umgehen dies nicht.

## Fehlerbehebung

Bei **An invite is already pending for this email** nutzen Sie in der vorhandenen Zeile **Link kopieren** oder **Erneut senden**. Prüfen Sie bei bestehenden Mitgliedern deren Zeile, statt wiederholt einzuladen.

Erstellen Sie bei abgelaufener oder widerrufener E-Mail-Einladung nach Prüfung von Adresse und Rolle einen Ersatz. Meldet **Erneut senden** eine Wartezeit, warten Sie entsprechend. Wenn ein Versandlimit erreicht ist, versuchen Sie es später erneut, statt dieselben Adressen wiederholt zu senden.

Prüfen Sie bei Annahmefehlern die angemeldete eingeladene Adresse, Linkgültigkeit sowie Mitglieder- und Domainregeln. Nutzen Sie bei bleibenden Zugriffsfehlern [privaten Support](https://app.dosya.dev/support) mit Workspace-Name und Meldung. Posten Sie keine aktiven Einladungs-URLs öffentlich.

## Häufige Fragen

### Kann ich Personen ohne dosya-Konto einladen?

Ja. Die eingeladene Person kann vor der Annahme ein Konto erstellen. Bei E-Mail-Einladungen muss dessen Adresse zur Einladung passen.

### Warum fehlt eine Rolle in der Auswahl?

Sie können nur Rollen vergeben, deren Berechtigungen Ihre eigenen nicht überschreiten. Der Inhaber kann die Rolle prüfen oder selbst einladen. Die Inhaberschaft wird gesondert übertragen.

### Entfernt Linkwiderruf auch frühere Beitritte?

Nein. Der Widerruf verhindert künftige Annahmen oder Beitritte. Bereits beigetretene Personen bleiben Mitglieder. Prüfen Sie ihren Zugriff gesondert.

## Weitere Anleitungen

- [Freigabelink für eine Datei erstellen](/sharing/create-link)
- [Vorhandenes Tutorial zur Teameinladung ansehen](https://dosya.dev/tutorials/invite-your-team/)
- [Vorhandenes Tutorial zu Rollen und Berechtigungen ansehen](https://dosya.dev/tutorials/set-roles-and-permissions/)
- [Vorhandenes Tutorial zu Workspace-Richtlinien ansehen](https://dosya.dev/tutorials/set-workspace-limits-and-policies/)

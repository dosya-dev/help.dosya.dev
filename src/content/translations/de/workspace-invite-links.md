---
{
  "articleId": "hc-workspace-invite-links",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Einladungslinks sicher verwenden",
  "summary": "Erstellen Sie einen Workspace-Einladungslink mit passender Rolle, Gültigkeit und Nutzungsgrenze. Prüfen oder widerrufen Sie ihn unter Team.",
  "category": "workspaces",
  "articleSlug": "invite-links",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Team-Oberflächen zum Erstellen und Verwalten von Einladungslinks am 2026-10-12 anhand lokaler aktueller Web-App und API geprüft. Screenshots nutzen isolierte repräsentative Workspace-Daten. Annahme, E-Mail-Domainregeln und Produktionszustellung anhand aktueller Quellen und automatisierter Tests geprüft, nicht mit einer Produktionseinladung.",
  "related": [
    "hc-invite-team",
    "hc-workspace-roles",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspace-Einladungslink",
    "Team-Einladung",
    "maximale Nutzungsanzahl",
    "Gültigkeit",
    "Einladung widerrufen",
    "Workspace beitreten"
  ],
  "sourceRevision": 1,
  "sourceHash": "8ec76a7fb2298c40eebaa56696ef41a47c04d2c34fae8a855da581243a711dfa"
}
---
Nutzen Sie einen Workspace-Einladungslink, wenn mehrere Personen dieselbe Rolle erhalten sollen und Sie nicht jede Einladung an eine E-Mail-Adresse binden müssen. Jeder mit der URL kann einen Beitritt versuchen. Legen Sie vor Weitergabe kurze Gültigkeit und eine realistische Nutzungsgrenze fest.

Für eine bestimmte Person lässt sich eine E-Mail-Einladung meist leichter kontrollieren. Die Anleitung [Personen in einen Workspace einladen](/workspaces/invite-team) beschreibt die adressgebundene Variante.

## Vor dem Start

- Wählen Sie den gewünschten Workspace und öffnen Sie **Team**. Prüfen Sie den Workspace-Namen unter dem Seitentitel.
- Sie brauchen **Mitglieder einladen**. Fehlt **Zum Workspace einladen**, fragen Sie einen Inhaber oder ein Mitglied mit dieser Berechtigung.
- Legen Sie die Rolle für alle Linknutzer fest. **Inhaber** steht nie zur Wahl. Inhaberschaft wird gesondert übertragen.
- Planen Sie die Zahl erfolgreicher Beitritte und die Gültigkeitsdauer.
- Behandeln Sie die URL wie Zugangsdaten. Nutzen Sie einen privaten Kanal und vermeiden Sie Tickets, öffentliche Dokumente oder Screenshots.

## Einladungslink erstellen

1. Wählen Sie in der Workspace-Navigation der Web-App **Team**.
2. Wählen Sie oben rechts **Zum Workspace einladen**.
3. Öffnen Sie das Register **Einladungslink**.
4. Wählen Sie unter **Rolle für neue Mitglieder** die integrierte oder eigene Rolle für neue Mitglieder. Die Auswahl zeigt nur Rollen, die Sie vergeben dürfen.
5. Wählen Sie unter **Max. Nutzungsanzahl** die kleinste für geplante Empfänger ausreichende Zahl. **Unbegrenzt** entfernt diesen Schutz.
6. Wählen Sie unter **Gültig bis** die Gültigkeit. Anfangs sind sieben Tage gewählt. **Nie** erstellt einen zeitlich unbegrenzten Link.
7. Wählen Sie **Einladungslink erstellen**.
8. Kopieren Sie die URL aus **Weitergabe des Links** und senden Sie sie nur an die gewünschten Personen.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">
    <img src="/screenshots/workspace-invite-link-controls-2026-10-12.webp" alt="dosya-Workspace-Einladung: Register Einladungslink mit Rolle, maximaler Nutzungsanzahl und Gültigkeit." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie zuerst **Rolle für neue Mitglieder**, dann **Max. Nutzungsanzahl** und **Gültig bis**. Wählen Sie erst danach **Einladungslink erstellen**. <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Link prüfen oder widerrufen

1. Öffnen Sie wieder **Team** und scrollen Sie zu **Einladungslinks**.
2. Prüfen Sie unter dem Link Rolle, Nutzungszahl und Gültigkeit.
3. Kopieren Sie die bestehende URL über die Kopieraktion, um sie erneut zu senden. Ein weiterer Link hat eine eigene URL und eigene Grenzen.
4. Wählen Sie **Widerrufen**, wenn der Link falsch zugestellt wurde, genug Personen beigetreten sind oder die Rolle nicht mehr passt.
5. Prüfen Sie nach jedem erwarteten Beitritt **Mitglieder**. Die Mitgliedszeile zeigt die erhaltene Rolle.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya-Teamseite mit Mitgliedern, offener E-Mail-Einladung und aktivem Einladungslink mit Rolle, Nutzungszahl, Gültigkeit, Kopieren und Widerruf." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die Zeile unter **Einladungslinks** zeigt Rolle, bisherige Nutzungen und Gültigkeit. Widerrufen Sie den Link, sobald keine weiteren Beitritte erlaubt sein sollen. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die neue URL erscheint mit Rolle, Nutzungszahl und Gültigkeit unter **Einladungslinks**. Eine berechtigte Person öffnet den Link, meldet sich an und tritt mit der gewählten Rolle bei. Nach erfolgreichem Beitritt steigt die Nutzungszahl.

Widerruf verhindert weitere Beitritte über diese URL. Bereits beigetretene Personen bleiben Mitglieder.

## Grenzen und Sicherheit

- Der Link ist nicht an eine Empfänger-E-Mail gebunden und lässt sich weiterleiten.
- Das Webformular bietet feste Nutzungszahlen und Gültigkeitsfristen. Die API lehnt nicht positive, gebrochene oder zu große Grenzen ab.
- Workspace-Mitgliedergrenzen und erlaubte E-Mail-Domains gelten auch beim Beitritt.
- Ersteller können mit dem eigenen Link keine zweite Mitgliedschaft erzeugen.
- Bereits aufgenommene Mitglieder erhalten darüber keinen zweiten Platz.
- Sie dürfen nicht für Rollen einladen, deren Berechtigungen über Ihre eigenen hinausgehen.
- Widerruf betrifft den Link, nicht bestehende Mitglieder. Ändern Sie deren Rolle oder entfernen Sie sie gesondert.

## Fehlerbehebung

**Zum Workspace einladen fehlt.** Der Rolle fehlt **Mitglieder einladen** oder Team-Zugriff ist nicht verfügbar. Bitten Sie den Workspace-Inhaber, Ihre Rolle zu prüfen.

**Die nötige Rolle fehlt.** Sie dürfen weder **Inhaber** noch Rollen mit weitergehenden Berechtigungen vergeben. Ein Inhaber kann eine geeignete benutzerdefinierte Rolle erstellen oder prüfen.

**Der Empfänger sieht einen abgelaufenen, widerrufenen oder ausgeschöpften Link.** Prüfen Sie die Zeile unter **Einladungslinks**. Soll die Person noch beitreten, erstellen Sie einen neuen Link mit bewusst festgelegten Grenzen. Umgehen Sie die Ablehnung nicht mit einer mächtigeren Rolle.

**Ein berechtigter Empfänger kann trotzdem nicht beitreten.** Prüfen Sie Workspace-Mitgliedergrenze, erlaubte E-Mail-Domains und bestehende Mitgliedschaft. Lassen Sie die genaue Fehlermeldung kopieren, ohne die aktive Einladungs-URL weiterzugeben.

**Der Link wurde öffentlich geteilt.** Widerrufen Sie sofort. Prüfen Sie **Mitglieder** und das Workspace-Aktivitätsprotokoll auf unerwartete Beitritte. Entfernen oder beschränken Sie danach Konten ohne berechtigten Zugriff.

## Häufige Fragen

### Kann ich einen erstellten Einladungslink bearbeiten?

Es gibt keine Bearbeitungsaktion. Widerrufen Sie den alten Link und erstellen Sie einen neuen mit nötiger Rolle und Grenzen.

### Ändert eine spätere Rollenänderung schon beigetretene Personen?

Nein. Die Linkrolle gilt beim Beitritt. Ändern Sie die Rolle bestehender Mitglieder in deren Zeile unter **Team**.

### Für einen dauerhaften Teamlink Nie und Unbegrenzt wählen?

Nur mit einem bewussten Verfahren zum Schutz und zur Prüfung dieser URL. Kurze Gültigkeit und begrenzte Nutzungszahl mindern Folgen versehentlichen Weiterleitens.

## Weitere Anleitungen

- [Personen in einen Workspace einladen](/workspaces/invite-team)
- [Integrierte und eigene Workspace-Rollen wählen](/workspaces/roles)
- [Mitglied entfernen, Workspace verlassen oder löschen](/workspaces/member-removal)

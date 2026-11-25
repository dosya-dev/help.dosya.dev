---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "de",
  "revision": 2,
  "title": "Workspace-Einladung an eine falsche E-Mail-Adresse korrigieren",
  "summary": "Widerrufen Sie die falsche offene Einladung und prüfen Sie den alten Link. Erstellen Sie dann eine neue Einladung mit der richtigen Adresse und Rolle. Den Ordnerzugriff richten Sie separat ein, nachdem die Person dem Workspace beigetreten ist.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Web-Teamseite, offene Einladungen, Widerrufs-API, Einladungserstellung und Berechtigungen am 2026-10-14 anhand lokaler Produktquellen und relevanter Tests geprüft. Die aktuelle UI ändert die Empfängeradresse offener Einladungen nicht direkt. Screenshots nutzen isolierte Workspace-Daten.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "falsche E-Mail-Adresse in Workspace-Einladung",
    "Team-Einladungsadresse korrigieren",
    "dosya-Einladung widerrufen",
    "sichere Workspace-Einladung",
    "richtiges Mitglied einladen"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
Die E-Mail-Adresse einer offenen dosya-Einladung lässt sich nicht direkt ändern. Widerrufen Sie bei einer falschen Adresse zuerst die Einladung. Erstellen Sie danach eine neue für die geprüfte Adresse. So besitzen nicht beide Adressen gültige Zugangslinks.

## Vor dem Start

- Prüfen Sie oben in der Seitenleiste den aktiven Workspace.
- Erfragen Sie die richtige Adresse in einem vertrauenswürdigen Gespräch mit dem Empfänger.
- Notieren Sie die vorgesehene Rolle und gegebenenfalls die Ordnerbeschränkung.
- Behandeln Sie kopierte Einladungs-URLs bis zum Ende ihrer Gültigkeit, ihrer Annahme oder ihrem Widerruf als Zugangsdaten.

## Falsche Einladung widerrufen

1. Öffnen Sie **Team** im gewünschten Workspace.
2. Suchen Sie unter **Ausstehende Einladungen** die falsche E-Mail-Adresse. Vergleichen Sie einladende Person, Rolle und Gültigkeit, um keine ähnlich benannte Einladung zu widerrufen.
3. Wählen Sie in dieser Zeile **Widerrufen**.
4. Lesen Sie unter **Einladung widerrufen?** die angezeigte Adresse und bestätigen Sie.
5. Warten Sie auf **Einladung widerrufen**. Die Zeile muss aus den ausstehenden Einladungen verschwinden.
6. Wurde der alte Link kopiert oder weitergesendet, öffnen Sie ihn in einem privaten Fenster. Die Einladung darf sich darüber nicht mehr annehmen lassen.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="dosya-Teamseite mit offenen Einladungen, E-Mail-Adresse, Rolle und Einladungsaktionen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie vor dem Widerruf falsche Adresse und Rolle unter <strong>Ausstehende Einladungen</strong>. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Korrigierte Einladung erstellen

1. Wählen Sie **Zum Workspace einladen**.
2. Geben Sie die geprüfte E-Mail-Adresse exakt ein.
3. Wählen Sie die vorgesehene Rolle. Den Ordnerzugriff richten Sie separat ein, nachdem die Person dem Workspace beigetreten ist.
4. Senden Sie die Einladung. Prüfen Sie, ob genau eine neue Zeile für die richtige Adresse erscheint.
5. Bitten Sie den Empfänger, vor Annahme Workspace-Name und Rolle zu prüfen.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="dosya-Dialog zur Workspace-Einladung mit E-Mail- und Rollenauswahl." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Ersatzadresse und Rolle erneut, bevor Sie die neue Einladung senden. <a href="/screenshots/workspace-invite-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die falsche Einladung ist widerrufen; über ihre alte URL ist keine Annahme mehr möglich. Unter **Ausstehende Einladungen** erscheint eine Ersatz-Einladung an die richtige Adresse mit der vorgesehenen Rolle. Den Ordnerzugriff richten Sie separat ein, nachdem die Person dem Workspace beigetreten ist.

## Grenzen und wichtige Details

- Widerruf entfernt kein Konto, das schon angenommen hat. Prüfen Sie **Mitglieder** gesondert.
- Eine eigene Rolle darf nur mit `invite_members` einladen oder widerrufen.
- Gehört die falsche Adresse einem bestehenden dosya-Konto, kann es eine Widerrufsbenachrichtigung in der App erhalten.
- Das Ende der Gültigkeit korrigiert die Adresse nicht. Widerrufen Sie zeitnah, wenn eine falsche Person das Postfach öffnen könnte.

## Fehlerbehebung

**Die falsche Adresse ist schon Mitglied.** Prüfen Sie Mitgliedszeile, Ordnerzugriff und Aktivität. Entfernen Sie bei unbeabsichtigtem Zugriff das Mitglied nach der zugehörigen Anleitung.

**Widerruf fehlt oder wird abgelehnt.** Prüfen Sie Workspace und Einladungsberechtigung. Bitten Sie einen Inhaber oder befugten Admin um Widerruf.

**Auch die korrigierte Einladung wirkt falsch.** Widerrufen Sie vor Annahme und prüfen Sie die Adresse außerhalb dosya.

## Weitere Anleitungen

- [Offene Einladungen prüfen](/workspaces/workspace-pending-invites)
- [Einladungslinks erstellen und steuern](/workspaces/invite-links)
- [Ordnerzugriff für Mitglieder festlegen](/workspaces/folder-access)

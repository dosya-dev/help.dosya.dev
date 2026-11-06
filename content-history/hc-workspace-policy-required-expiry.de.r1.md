---
{
  "articleId": "hc-workspace-policy-required-expiry",
  "locale": "de",
  "revision": 1,
  "title": "Gültigkeit von Workspace-Freigabelinks begrenzen",
  "summary": "Setzen Sie die maximale Gültigkeit von Workspace-Freigabelinks. Prüfen Sie längere Werte und Nie. Unterscheiden Sie Obergrenze und Standardgültigkeit.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-required-expiry",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Wortlaut und Verhalten anhand von apps/web/src/pages/settings.tsx, components/share-modal.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, lib/share/expiry.ts, create.ts, update.ts und zugehörigen Tests geprüft. Nur Repository-Prüfung. Keine Produktionsrichtlinie geändert.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "Workspace-Richtlinie für begrenzte Linkgültigkeit",
    "Workspace-Richtlinien durchsetzen",
    "Gültigkeitsrichtlinie für Freigabelinks",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "403893c8b2768d366aa93ba1054e21e20b74387475fa97943ed0d61075fef702"
}
---
dosya erzwingt begrenzte Gültigkeit über **Max. Gültigkeit von Freigabelinks**. Bei einer positiven Dauer kann ein neuer Link nicht unbegrenzt gelten. Ein späteres Datum oder **Nie** wird still auf das Workspace-Maximum gekürzt.

Dies unterscheidet sich von **Standardgültigkeit von Freigabelinks**. Der Standard wählt nur einen änderbaren Wert vor. Das Maximum ist die endgültige serverseitige Obergrenze.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp" alt="Linkgültigkeit begrenzen: Workspace-Maximum setzen und prüfen, ob ein neuer Link mit Nie auf diese Grenze gekürzt wird." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie eine positive Dauer unter **Max. Gültigkeit von Freigabelinks** und speichern Sie. Prüfen Sie dann das tatsächlich zurückgegebene Gültigkeitsdatum eines Testlinks. <a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verfügbare Bedienelemente

Die Einstellungen bieten **Keine Obergrenze**, **1 Tag**, **7 Tage**, **30 Tage**, **90 Tage** und **1 Jahr**. **Keine Obergrenze** entfernt die Workspace-Obergrenze. Es erzwingt keine unbegrenzte Gültigkeit, da der Freigabedialog weiter mit seinem Standard startet.

**Standardgültigkeit von Freigabelinks** bietet **7 Tage (Standard)**, **1 Tag**, **7 Tage**, **30 Tage**, **90 Tage** und **1 Jahr**. Ohne Workspace-Standard startet der Web-Freigabedialog mit 7 Tagen. Ein gespeicherter Standard muss ganzzahlig zwischen 1 und 3.650 Tagen liegen und darf das Workspace-Maximum nicht übersteigen.

Inhaber und Admin können beide Felder ändern. Eine eigene Rolle braucht **Einstellungen aufrufen** und **Einstellungen verwalten**. Der gemeinsame Freigabedienst wendet die Obergrenze auf Datei-, Ordner-, Bündel- und per E-Mail erstellte Freigabelinks an.

## Schritte

1. Aktivieren Sie den richtigen Workspace und öffnen Sie **Einstellungen → Sicherheit**.
2. Suchen Sie **Max. Gültigkeit von Freigabelinks** mit der Beschreibung **Gültigkeitsdauer von Freigabelinks begrenzen.**
3. Wählen Sie die längste laut Unternehmensrichtlinie erlaubte Dauer. Speichern Sie daneben.
4. Setzen Sie **Standardgültigkeit von Freigabelinks** höchstens auf die Obergrenze. Der Standard lenkt übliche Freigaben, setzt aber keine Grenze durch.
5. Erstellen Sie für eine unkritische Datei einen Testlink. Wählen Sie unter **Gültig für** bewusst **Nie** oder ein Datum jenseits des Maximums.
6. Prüfen Sie nach Erstellung die tatsächliche Gültigkeit auf Freigabe oder in der Linkanalyse. Der Server darf keinen späteren Zeitstempel als `creation time + maximum days` liefern.
7. Ändern Sie die Gültigkeit dieses Links erneut über das Maximum. Dieselbe Regel kürzt die Änderung, das Linktoken bleibt gleich.
8. Dokumentieren Sie das Ergebnis und wählen Sie **Widerrufen**. Ein widerrufener Link lässt sich nicht mehr bearbeiten.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Workspace-Sicherheitseinstellungen mit Max. Gültigkeit von Freigabelinks und Standardgültigkeit von Freigabelinks in getrennten Zeilen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das Maximum setzt eine Obergrenze durch. Der benachbarte Standard bestimmt nur die Vorauswahl im Freigabedialog. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zeitpunkt und bestehende Links

Das Maximum zählt ab Linkerstellung oder Änderung seiner Gültigkeit. Bei 7 Tagen sind es aktuelle Unix-Zeit plus 7 × 86.400 Sekunden. Ein Gültigkeitsdatum muss zudem mindestens 60 Sekunden und höchstens 3.650 Tage in der Zukunft liegen.

Ein neues Workspace-Maximum ändert unberührte Links nicht rückwirkend. Ein unbegrenzt oder lange gültiger Link behält seinen Zeitstempel bis zur Gültigkeitsänderung, zum Widerruf oder zum Fristende. Prüfen Sie bei Verschärfung aktuelle Links gesondert.

Für Ersteller im Free-Tarif gilt bereits eine Fair-Use-Grenze von sieben Tagen, auch bei **Keine Obergrenze**. Treffen Free-Regel und Workspace-Maximum zu, gilt das frühere Ende.

Empfänger nutzen den Link nur bis zum endgültig gespeicherten Gültigkeitsende, nicht bis zum versuchten späteren Wert. Prüfen Sie die erfolgreiche Erstellungsantwort. Erfolg allein belegt bei stiller Kürzung nicht das gewünschte Datum.

## Fehlerbehebung

**You don't have permission: manage settings.** Lassen Sie sich Einstellungszugriff und **Einstellungen verwalten** erteilen oder bitten Sie Inhaber/Admin, die Obergrenze zu setzen.

**default share expiry cannot be longer than this workspace's share link cap of … days.** Senken Sie den Standard höchstens auf die Obergrenze oder erhöhen Sie erst das Maximum.

**default share expiry days must be a whole number between 1 and 3650, or empty for no default.** Nutzen Sie eine UI-Vorauswahl oder leeren Sie den Standard. Das Workspace-Maximum bleibt unabhängig.

**Expiry must be at least a minute in the future.** Wählen Sie ein späteres Datum. Abweichende Client- und Serveruhren können einen fast sofortigen Zeitpunkt ungültig machen.

**Expiry cannot be more than 3650 days from now.** Wählen Sie ein früheres Datum. Diese absolute 10-Jahres-Grenze gilt auch bei **Max. Gültigkeit von Freigabelinks** mit **Keine Obergrenze**.

**Ein älterer Link zeigt weiter Nie.** Das Maximum wirkt nicht rückwirkend. Ändern Sie seine Gültigkeit richtlinienkonform oder widerrufen und erstellen Sie ihn neu.

## Erwartetes Ergebnis

Jeder neue Freigabelink im Workspace endet spätestens am konfigurierten Maximum, auch bei **Nie**. Der Standard bleibt als Vorauswahl sichtbar. Ältere Links werden gesondert behandelt, statt ihre Änderung vorauszusetzen.

## Weitere Anleitungen

- [Workspace-Richtlinien festlegen](/workspaces/policies)
- [Rollen wählen](/workspaces/roles)

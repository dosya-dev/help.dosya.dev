---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "de",
  "revision": 1,
  "title": "Öffentliche Freigabelinks im Workspace beschränken",
  "summary": "Deaktivieren Sie neue öffentliche Links oder verlangen Sie Passwörter. Setzen Sie Standard- und Maximalgültigkeit. Prüfen Sie alte URLs und still gekürzte Fristen.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts und apps/api/src/lib/share/create.unit.test.ts geprüft. Keine Produktionsfreigabe geändert.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "Workspace-Richtlinie für öffentliche Links",
    "Workspace-Richtlinien durchsetzen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
Workspace-Sicherheitseinstellungen regeln neue und bearbeitete Freigabelinks. Deaktivierte Erstellung widerruft keine vorhandene URL. Prüfen und widerrufen Sie aktive Links daher gesondert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Öffentliche Linkrichtlinie: eine Sicherheitsregel, Einstellungen aktualisiert, genaue Passwortpflicht-Ablehnung und gesonderte Prüfung älterer Links." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testen Sie nach dem Cache-Abgleich einen Testlink. Behandeln Sie bestehende URLs gesondert. Bei Passwortpflicht erscheint die dokumentierte Workspace-Meldung. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Der Admin braucht **Einstellungen aufrufen** und **Einstellungen verwalten**.
- Der Tester braucht auch **Freigabelinks erstellen** und Zugriff auf die gewählte Datei oder den Ordner.
- Bereiten Sie ein Testelement vor. URL-Widerruf ist für dieses Token endgültig.

## Schritte

1. Öffnen Sie **Workspace-Einstellungen → Sicherheit** im richtigen Workspace.
2. Aktivieren Sie **Öffentliche Freigabelinks deaktivieren** oder **Passwort für Freigabelinks verlangen**, oder wählen Sie **Max. Gültigkeit von Freigabelinks** und **Standardgültigkeit von Freigabelinks**.
3. Speichern Sie die Zeile. Warten Sie auf **Einstellungen aktualisiert — Ihre Sicherheitseinstellung wurde gespeichert.**
4. Öffnen Sie nach dem Cache-Abgleich den Freigabedialog des Testelements als normales Mitglied.
5. Versuchen Sie einen neuen Link. Prüfen Sie dessen URL privat auf Passwort und tatsächliche Gültigkeit.
6. Prüfen Sie ältere Links unter **Freigabe** gesondert. Widerrufen Sie jeden, der nicht mehr der Richtlinie entspricht.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referenz für öffentliche Linkrichtlinien: dosya-Workspace-Richtlinien für Freigaben, Sicherheit und Mitgliedsaktionen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz für öffentliche Linkrichtlinien: dosya-Workspace-Richtlinien für Freigaben, Sicherheit und Mitgliedsaktionen. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verhalten der Regeln

Bei deaktivierter Erstellung meldet der Server **Share links are disabled for this workspace**. Ohne Passwort liefert die Passwortpflicht **This workspace requires a password on all share links**. Freigabepasswörter brauchen mindestens acht Zeichen.

Für die Gültigkeit bietet die UI **Keine Obergrenze** sowie 1, 7, 30, 90 oder 365 Tage. Der Server akzeptiert ganze Zahlen bis 3.650 Tage. Längere Anfragen werden still auf das Workspace-Maximum gekürzt. Der Standard bestimmt die Vorauswahl und darf das Maximum nicht übersteigen.

## Erwartetes Ergebnis

Neue Links folgen der gespeicherten Regel. Die Test-URL belegt Passwort und tatsächliche Gültigkeit. Widerrufen Sie jeden älteren Link, der der Regel nicht entspricht, einzeln.

## Fehlerbehebung

**You don’t have access to workspace settings.** Der Rolle fehlt **Einstellungen aufrufen**.

**You don’t have permission: manage settings.** Seitenzugriff allein erlaubt noch kein Speichern von Sicherheitsfeldern.

**Die Linkgültigkeit ist kürzer als gewählt.** Das Workspace-Maximum kürzt längere Anfragen still. Prüfen Sie den erstellten Link, statt sich auf den Formularwert zu verlassen.

## Weitere Anleitungen

- [Workspace-Richtlinien festlegen](/workspaces/policies)
- [Rollen wählen](/workspaces/roles)

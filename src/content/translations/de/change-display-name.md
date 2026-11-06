---
{
  "articleId": "hc-change-display-name",
  "locale": "de",
  "revision": 1,
  "title": "Anzeigenamen Ihres Kontos ändern",
  "summary": "Ändern Sie „Vollständiger Name“ für alle Workspaces. Beachten Sie die Grenze von 80 Zeichen und prüfen Sie den gespeicherten Namen. E-Mail-Adresse und Passwort bleiben gleich.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts und apps/api/src/pages/api/me/name.unit.test.ts geprüft. Keine Anfrage erreichte Produktionsdienste oder einen Identitätsanbieter.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "Anzeigenamen ändern",
    "Dosya vollständiger Name",
    "Name im Kontoprofil",
    "Cloud-Speicher-Konto"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
Ihr Dosya-Anzeigename steht unter **Profil → Identität** im Feld **Vollständiger Name**. Teammitglieder sehen ihn in allen Workspaces. Einmaliges Speichern ändert den Namen dieses Kontos überall, wo er erscheint. E-Mail-Adresse, Anmeldepasswort sowie die Inhaberschaft von Workspaces und Dateien bleiben unverändert.

Namen dürfen Leerzeichen, Apostrophe, Bindestriche und Unicode-Schriften enthalten. Dosya entfernt Leerzeichen am Anfang und Ende und unsichtbare Formatierungszeichen, normalisiert den Text und erlaubt höchstens **80 Zeichen**. Ein leerer oder nur aus unsichtbaren Zeichen bestehender Wert ergibt **Name erforderlich**; ein zu langer **Name zu lang (max. 80 Zeichen)**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Profilablauf zum Ändern von Full name und Speichern des kontoweiten Anzeigenamens." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ändern Sie <strong>Full name</strong>, speichern Sie einmal und prüfen Sie den Namen in der Kopfzeile des Kontos. Lassen Sie <strong>Email address</strong> unverändert. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Identität**. Öffnen Sie im kompakten Weblayout **Profil** und wählen Sie **Identität**.
2. Prüfen Sie die E-Mail-Adresse unter dem Namen, damit Sie das richtige Konto bearbeiten.
3. Geben Sie in **Vollständiger Name** den Namen für Teammitglieder ein. Nach der Normalisierung sind höchstens 80 Zeichen zulässig.
4. Wählen Sie daneben **Speichern**.
5. Warten Sie auf **Gespeichert — Ihr Name wurde aktualisiert.**
6. Laden Sie **Identität** neu und öffnen Sie einen Workspace, in dem ein anderes Mitglied Ihren Namen sehen kann.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identitätseinstellungen des Kontos mit Full name, Save und der unveränderten Zeile Email address." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Feld <strong>Full name</strong> bestimmt den kontoweiten Anzeigenamen. Die separate Zeile <strong>Email address</strong> bleibt die Adresse für Anmeldung und Abrechnung. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was sich nach dem Speichern ändert

Der neue Wert wird im Konto gespeichert. Zwischengespeicherte Identitätsdaten für Browser- und Mobilanmeldungen werden ungültig. Beim nächsten Abruf können die Apps daher den neuen Namen erhalten. Bestehende Sitzungen bleiben angemeldet.

Der Name kann in Mitgliederlisten, Einladungen, Freigabeaktivitäten und anderen gemeinsamen Ansichten erscheinen. Er gehört zum Konto. Sie können daher nicht für jeden Workspace einen eigenen persönlichen Anzeigenamen festlegen.

## Fehlerbehebung

Reagiert **Speichern** nicht, ersetzen Sie einen nur aus Leerzeichen bestehenden Inhalt. Kürzen Sie einen abgelehnten zu langen Namen auf höchstens 80 Zeichen. Bei einem Anfragenfehler erscheint **Update nicht möglich** mit der Servermeldung oder, wenn kein genauer Grund vorliegt, **Die Änderung ließ sich nicht speichern.**

Bleibt der alte Name in einer geöffneten Ansicht stehen, laden Sie diese nach der Erfolgsmeldung neu. Ändert sich die E-Mail-Adresse oder wird ein Bestätigungscode verlangt, haben Sie die separate E-Mail-Änderung geöffnet. Brechen Sie diese zuerst ab.

## Erwartetes Ergebnis

Nach dem Aktualisieren erscheint der neue Anzeigename auch in gemeinsamen Kontoansichten. Die E-Mail-Adresse für die Anmeldung und aktive Sitzungen bleiben unverändert.

## Weitere Anleitungen

- [Ändern Sie die Profileinstellungen](/account/profile-settings)
- [Prüfen Sie Ihre Sitzungen](/account/sessions)

---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "de",
  "revision": 1,
  "title": "E-Mail-Adresse innerhalb von 24 Stunden nach der Registrierung bestätigen",
  "summary": "Per E-Mail registrierte Konten, die 24 Stunden unbestätigt bleiben, werden gelöscht. Erfahren Sie, wen das betrifft, wie Sie rechtzeitig bestätigen und nach der Löschung neu beginnen.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (24-stündige Frist, stündliche Durchläufe, Ausnahme für OAuth), apps/api/src/pages/api/auth/signup.ts (Wiederverwendung eines unbestätigten Datensatzes, ohne created_at zurückzusetzen), apps/api/src/lib/oauth.ts und apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts und apps/help/src/content/articles/signin-complete-email-verification.md. Kein Konto wurde 24 Stunden lang unbestätigt gelassen, um eine echte Löschung zu beobachten.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "unbestätigtes Konto",
    "Frist für die E-Mail-Bestätigung",
    "Konto nach Registrierung gelöscht",
    "Bestätigungscode",
    "erneut registrieren",
    "E-Mail-Bestätigung"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
Ein neues Konto mit E-Mail-Adresse und Passwort muss nachweisen, dass die Adresse Ihnen gehört. Solange Sie den Code aus unserer E-Mail nicht eingegeben haben, kann sich das Konto nicht anmelden. Bleibt es 24 Stunden lang unbestätigt, löschen wir es.

Das betrifft nur Registrierungen per E-Mail, die nie bestätigt wurden. Mit **Google**, **GitHub** oder **Apple** erstellte Konten gelten von Anfang an als bestätigt, weil der Identitätsanbieter die Adresse bereits bestätigt hat. Ein Konto, das einmal bestätigt wurde, wird durch diese Regel nie entfernt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Vier Schritte: registrieren, den per E-Mail gesendeten Code eingeben, den Code erneut senden oder die Adresse ändern und innerhalb von 24 Stunden bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bestätigen Sie innerhalb von 24 Stunden. Danach werden unbestätigte Registrierungen per E-Mail gelöscht. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Warum wir unbestätigte Registrierungen entfernen

Ein unbestätigtes Konto kann sich nicht anmelden, enthält also keine Dateien und ist für niemanden nutzbar. Meist steckt eine vertippte Adresse oder ein abgebrochener Versuch dahinter. Blieben solche Konten bestehen, wäre die Adresse blockiert: Niemand sonst könnte sie registrieren, auch nicht ihr eigentlicher Inhaber. Nach einem Tag ist die Adresse wieder frei, und nicht nutzbare personenbezogene Daten verschwinden aus unseren Systemen.

## Schritte: vor Fristende bestätigen

1. Registrieren Sie sich mit Ihrer E-Mail-Adresse und einem Passwort. Wir senden sofort einen sechsstelligen Code an diese Adresse.
2. Öffnen Sie die E-Mail mit dem Betreff **Your dosya.dev verification code** und prüfen Sie den Absender und die Adresse, an die sie gesendet wurde.
3. Geben Sie den Code unter **E-Mail-Bestätigung** ein und wählen Sie **E-Mail bestätigen**. Ein Code ist 10 Minuten gültig.
4. Ist der Code abgelaufen oder nie angekommen, wählen Sie **Neu senden** und nutzen Sie nur die neueste E-Mail. Sehen Sie auch in Spam- oder Quarantäneordnern nach.
5. Haben Sie eine falsche Adresse eingegeben, wählen Sie **Andere E-Mail-Adresse verwenden** und registrieren Sie sich erneut mit der richtigen.
6. Sobald der Code akzeptiert ist, öffnet dosya **Willkommen** (oder Ihre ausstehende Codeeinlösung). Das Konto ist jetzt bestätigt, und die 24-Stunden-Regel gilt nicht mehr dafür.

Die [Anleitung zur E-Mail-Bestätigung](/account/signin-complete-email-verification) erklärt Versandlimits und Codesperren im Detail.

## Was zu den 24 Stunden zählt

Die Frist beginnt, wenn das Konto erstmals erstellt wird. Ein erneutes Absenden des Registrierungsformulars mit derselben Adresse startet sie nicht neu: Wir verwenden das ausstehende Konto weiter und senden einen neuen Code, die ursprüngliche Startzeit bleibt aber bestehen.

Wir suchen einmal pro Stunde nach abgelaufenen Registrierungen. Die Löschung kann daher bis etwa eine Stunde nach Fristablauf erfolgen. Wenn Sie bestätigen, bevor Ihr Konto dabei erfasst wird, bleibt es erhalten.

Zu viele falsche Codes können die Bestätigung bis zu 24 Stunden sperren. Dauert die Sperre über die Frist hinaus, wird das Konto womöglich gelöscht, bevor Sie es erneut versuchen können. Registrieren Sie sich dann einfach neu, sobald die Adresse frei ist.

## Schneller: mit einem Identitätsanbieter anmelden

Gehört die Adresse zu einem Google-, GitHub- oder Apple-Konto, können Sie sich mit diesem Identitätsanbieter anmelden, statt auf einen Code zu warten. Mit derselben Adresse wird das ausstehende Konto sofort bestätigt. Das bei der Registrierung gewählte Passwort wird dabei ersetzt. Sie melden sich danach also mit dem Identitätsanbieter an oder legen später ein neues Passwort fest. Siehe [Anmeldemethoden](/account/identity-and-sign-in).

## Erwartetes Ergebnis

Ein bestätigtes Konto bleibt ohne Frist bestehen. Ein unbestätigtes wird nach 24 Stunden gelöscht, zusammen mit dem leeren Workspace, den wir dafür angelegt haben. Seine E-Mail-Adresse kann danach erneut registriert werden.

## Wenn Ihr Konto entfernt wurde

Es gibt nichts wiederherzustellen: Das Konto konnte sich nicht anmelden und enthielt daher keine Dateien. Beginnen Sie neu mit [Konto erstellen](/account/create-and-verify-account). Sie können dieselbe Adresse verwenden, sie wird als neu akzeptiert. Hatten Sie einen Lizenz- oder Aktionscode eingegeben, geben Sie ihn nach der Bestätigung erneut ein.

## Weitere Anleitungen

- [E-Mail-Adresse vor der Anmeldung bestätigen](/account/signin-complete-email-verification)
- [Konto erstellen und E-Mail-Adresse bestätigen](/account/create-and-verify-account)
- [Anmeldemethoden verstehen](/account/identity-and-sign-in)
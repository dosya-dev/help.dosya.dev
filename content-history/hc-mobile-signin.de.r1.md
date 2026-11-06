---
{
  "articleId": "hc-mobile-signin",
  "locale": "de",
  "revision": 1,
  "title": "Auf dem Mobilgerät bei Dosya anmelden",
  "summary": "Melden Sie sich auf iPhone oder Android mit Passwort, Google, GitHub oder Apple an. Schließen Sie erforderliche Abfragen ab und prüfen Sie zuerst den richtigen Workspace.",
  "category": "account",
  "articleSlug": "mobile-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand der Quellen apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/tokenStore.ts, apps/mobile/src/api/client.ts, apps/api/src/pages/api/auth/mobile/login.ts und apps/api/src/lib/auth-login.ts geprüft. Kein physisches iPhone, Android-Gerät, Store-Build oder produktives Konto für diese Prüfung genutzt.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-two-factor-signin",
    "hc-sessions"
  ],
  "keywords": [
    "mobile Dosya-Anmeldung",
    "iPhone-Cloud-Speicher-Anmeldung",
    "Android-Dateifreigabe-Anmeldung",
    "mobile Zwei-Faktor-Authentifizierung",
    "Dosya-Workspace"
  ],
  "sourceRevision": 6,
  "sourceHash": "cc6698e1b7e40b4dc1936621e4263fd0fb1ad6a0358bdb76b6e3ec4ddfbee87d"
}
---
Die mobile Dosya-App unterstützt die Anmeldung per E-Mail und Passwort sowie mit Google, GitHub und Apple. Auf dem iPhone öffnet **Mit Apple anmelden** Apples natives Fenster, auf Android den Browser. Google und GitHub nutzen auf beiden Plattformen den Browser. Diese Anmeldemethoden funktionieren ab iOS 15.1 und Android 7.0.

Ihre Workspace-Rolle entscheidet nicht über die Authentifizierung. Die Mitgliedschaft bestimmt, welche Workspaces und Dateien nach Beginn der Kontositzung erscheinen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" alt="Mobiler Anmeldeweg mit Zugangsdaten, möglicher Zwei-Faktor-Abfrage und Workspace-Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie den angeforderten Faktor für Ihr Konto, schließen Sie gegebenenfalls die Sicherheitsabfrage ab und prüfen Sie vor Dateiänderungen den Workspace. <a class="workflow-map-full" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Installieren Sie Dosya über die Plattformquelle der Installationsanleitung.
- Halten Sie Ihre Konto-E-Mail und Ihr Passwort oder den Zugriff auf die verknüpfte Google-, GitHub- oder Apple-Identität bereit.
- Bei aktiver Zwei-Faktor-Authentifizierung brauchen Sie eine Authentifizierungs-App, ein E-Mail-Postfach oder einen ungenutzten Notfallcode.
- Verbinden Sie das Telefon mit dem Internet. Offline kann eine gespeicherte Sitzung wiederhergestellt werden. Eine neue Anmeldung muss die API erreichen.

## Schritte

1. Öffnen Sie Dosya. Eine bereits genutzte Installation zeigt **Willkommen zurück** mit **E-Mail**, **Passwort**, **Passwort vergessen?** und **Anmelden**.
2. Geben Sie für die Passwortanmeldung Ihre vollständige E-Mail-Adresse und Ihr Passwort ein und tippen Sie auf **Anmelden**. Die App entfernt Leerzeichen am Anfang und Ende und vereinheitlicht die Groß-/Kleinschreibung der E-Mail vor dem Versand.
3. Wählen Sie alternativ **Mit Google fortfahren**, **Mit GitHub fortfahren** oder **Mit Apple anmelden**. Schließen Sie die Anmeldung auf der Anbieterseite ab und kehren Sie zu Dosya zurück. Die zuletzt genutzte Methode trägt auf diesem Telefon **Zuletzt verwendet**.
4. Braucht das Konto einen weiteren Faktor, öffnet Dosya **Zwei-Faktor-Authentifizierung**. Geben Sie den Code aus der E-Mail oder App ein oder tippen Sie auf **Notfallcode verwenden**. Wählen Sie dann **Prüfen**.
5. Öffnen Sie nach Sitzungsbeginn **Einstellungen** und prüfen Sie den Namen und die E-Mail-Adresse auf der Kontokarte.
6. Öffnen Sie **Dateien** und lesen Sie den Workspace-Namen im Kopfbereich. Wechseln Sie dort, wenn die gewünschten Dateien anderswo liegen.
7. Öffnen Sie einen bekannten, nicht sensiblen Ordner. Sein Inhalt muss zu Konto und Workspace passen, bevor Sie Sicherung oder Uploads aktivieren.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile Dosya-Verfügbarkeitskarten für unterstützte iPhone- und Android-Installationen." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Die unterstützten iPhone- und Android-Apps können dasselbe Dosya-Konto nutzen. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Dosya öffnet die Tabs für die angemeldete Sitzung. **Einstellungen** zeigt die gewünschte Identität, **Dateien** einen zum Konto gehörenden Workspace. Eine neue Mobilsitzung erscheint unter **Profil → Sitzungen**. Das Zugriffstoken gilt eine Stunde. Es wird über Sitzungszugangsdaten erneuert, die ohne Widerruf bis zu 60 Tage gültig bleiben können.

## Sicherheit und Sitzungsverhalten

- Bei erfolgreicher Anmeldung werden das Tokenpaar und das letzte bekannte Profil im sicheren Systemspeicher gespeichert. Auf dem iPhone ist das Token für Hintergrundarbeit lesbar, sobald das Gerät nach einem Neustart einmal entsperrt wurde.
- Ein abgelaufenes Zugriffstoken führt zu einem erneuten Versuch über die gespeicherte Erneuerungssitzung. Netzausfall oder Serverfehler allein löschen keine Zugangsdaten.
- **Abmelden** widerruft bei erreichbarem Server die Mobilsitzung, entfernt lokale Tokens, leert den Kontocache und meldet die App ab.
- Passwort- und OAuth-Zugänge erzwingen die eingerichtete Zwei-Faktor-Methode. Die abgeschlossene Anbieterseite umgeht 2FA nicht.
- Fotozugriff, Push-Berechtigung und Sicherungswahl sind Geräteeinstellungen. Die Anmeldung erteilt sie nicht stillschweigend.

## Fehlerbehebung

**Die App meldet „Email and password are required.“** Füllen Sie beide Felder aus. Ein leeres Passwort oder nur Leerzeichen in der E-Mail werden vor der Authentifizierung abgewiesen.

**Sie sehen „Invalid email or password.“** Geben Sie die Zugangsdaten neu ein oder nutzen Sie **Passwort vergessen?**. Raten Sie nicht: Fehler aus einem Netz lösen 15-minütige und einstündige Netzsperren aus. 20 aufeinanderfolgende Fehler können das Konto für 24 Stunden sperren.

**Die Antwort lautet „Please verify your email before signing in.“** Bestätigen Sie diese E-Mail-Adresse und kehren Sie zu **Willkommen zurück** zurück.

**Dosya zeigt „Die Netzwerkanfrage ließ sich nicht abschließen.“** Prüfen Sie die Verbindung und versuchen Sie es erneut. Die App erhielt keine API-Antwort. Das unterscheidet sich von abgewiesenen Zugangsdaten.

**Ein Anbieterrückruf wird abgewiesen.** Bei **Dieser Anmeldelink stammt nicht aus dieser App. Versuchen Sie, sich erneut anzumelden.** starten Sie die Anbieteranmeldung neu in Dosya, statt einen alten Link zu öffnen.

**Nach Anmeldung erscheinen falsche Dateien.** Prüfen Sie zuerst die Kontokarte, dann den Workspace-Kopfbereich. Workspace-Wechsel und Kontowechsel unterscheiden sich.

## Weitere Anleitungen

- [Mobile Dosya-App installieren](/account/mobile-install)
- [Mobile Zwei-Faktor-Anmeldung abschließen](/account/mobile-two-factor-signin)
- [Sitzungen prüfen und widerrufen](/account/sessions)
